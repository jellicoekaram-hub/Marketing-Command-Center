#!/usr/bin/env python3
"""
MCP stdio server exposing Meta Marketing API operations as tools.

Every mutate operation requires an approval_id in args and is logged to governance.
All created campaigns default to PAUSED status.

Run: python -m app.mcp.meta_mcp
"""
from __future__ import annotations

import asyncio
import json
import sys

TOOLS_MANIFEST = [
    {
        "name": "get_insights",
        "description": "Read campaign insights from Meta Marketing API",
        "inputSchema": {
            "type": "object",
            "properties": {
                "campaign_ids": {
                    "type": "array",
                    "items": {"type": "string"},
                    "description": "Meta campaign IDs to fetch insights for",
                },
                "date_preset": {
                    "type": "string",
                    "description": "Date preset (e.g. last_30_days, last_7_days)",
                    "default": "last_30_days",
                },
            },
        },
    },
    {
        "name": "create_campaign",
        "description": "Create a PAUSED Meta campaign (requires approval_id)",
        "inputSchema": {
            "type": "object",
            "required": ["approval_id", "approver", "name", "objective"],
            "properties": {
                "approval_id": {"type": "string", "description": "ID of approved ApprovalGate"},
                "approver": {"type": "string", "description": "Approver email/name"},
                "name": {"type": "string", "description": "Campaign name"},
                "objective": {"type": "string", "description": "Campaign objective (e.g. LEAD_GENERATION)"},
                "campaign_id": {"type": "string", "description": "Internal campaign ID for governance log"},
            },
        },
    },
    {
        "name": "pause_campaign",
        "description": "Pause a live Meta campaign (requires approval_id)",
        "inputSchema": {
            "type": "object",
            "required": ["approval_id", "approver", "campaign_id"],
            "properties": {
                "approval_id": {"type": "string"},
                "approver": {"type": "string"},
                "campaign_id": {"type": "string", "description": "Meta campaign ID to pause"},
            },
        },
    },
]


def _require_approval(args: dict) -> None:
    if not args.get("approval_id"):
        raise ValueError("approval_id is required for mutate operations")
    if not args.get("approver"):
        raise ValueError("approver is required for mutate operations")


async def _handle_tool_call(tool_name: str, args: dict) -> dict:
    from app.integrations import meta

    if tool_name == "get_insights":
        campaign_ids = args.get("campaign_ids", [])
        date_preset = args.get("date_preset", "last_30_days")
        if campaign_ids:
            results = []
            for cid in campaign_ids:
                results.append(await meta.get_insights(cid, date_preset))
            return {"results": results}
        return await meta.get_campaign_performance([])
    elif tool_name == "create_campaign":
        _require_approval(args)
        return await meta.create_campaign(args, args["approval_id"], args["approver"])
    elif tool_name == "pause_campaign":
        _require_approval(args)
        return await meta.pause_campaign(
            args["campaign_id"], args["approval_id"], args["approver"]
        )
    else:
        raise ValueError(f"Unknown tool: {tool_name}")


def _send(response: dict) -> None:
    sys.stdout.write(json.dumps(response) + "\n")
    sys.stdout.flush()


async def _main() -> None:
    for line in sys.stdin:
        line = line.strip()
        if not line:
            continue
        try:
            request = json.loads(line)
        except json.JSONDecodeError as exc:
            _send({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(exc)}})
            continue

        req_id = request.get("id")
        method = request.get("method", "")
        params = request.get("params", {})

        try:
            if method == "initialize":
                _send({
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "protocolVersion": "2024-11-05",
                        "capabilities": {"tools": {}},
                        "serverInfo": {"name": "meta-mcp", "version": "1.0.0"},
                    },
                })
            elif method == "tools/list":
                _send({"jsonrpc": "2.0", "id": req_id, "result": {"tools": TOOLS_MANIFEST}})
            elif method == "tools/call":
                tool_name = params.get("name")
                tool_args = params.get("arguments", {})
                result = await _handle_tool_call(tool_name, tool_args)
                _send({
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "result": {
                        "content": [{"type": "text", "text": json.dumps(result, default=str)}]
                    },
                })
            else:
                _send({
                    "jsonrpc": "2.0",
                    "id": req_id,
                    "error": {"code": -32601, "message": f"Method not found: {method}"},
                })
        except Exception as exc:
            _send({
                "jsonrpc": "2.0",
                "id": req_id,
                "error": {"code": -32603, "message": str(exc)},
            })


if __name__ == "__main__":
    asyncio.run(_main())
