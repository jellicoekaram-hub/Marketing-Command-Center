from __future__ import annotations

import uuid
from datetime import datetime

from fastapi import APIRouter, HTTPException

from app.database import _mem_filter, _mem_get, _mem_insert, _mem_update
from app.models.approval import ApprovalAction, ApprovalGate, GateStatus

router = APIRouter(prefix="/api/approvals", tags=["approvals"])

_DEFAULT_GATES = [
    {
        "gate_number": 1,
        "title": "Strategy",
        "approver_role": "MARKETING MANAGER",
        "approver_name": "Sarah Al Mansouri",
        "status": "pending",
        "risk": "LOW",
        "evidence": ["Campaign brief v3.pdf", "Budget allocation doc", "Target audience analysis"],
        "note": "",
    },
    {
        "gate_number": 2,
        "title": "Creative Direction",
        "approver_role": "BRAND + MKT MGR",
        "approver_name": "Omar Khalid + Sarah Al Mansouri",
        "status": "locked",
        "risk": "MEDIUM",
        "evidence": [],
        "note": "",
    },
    {
        "gate_number": 3,
        "title": "Assets",
        "approver_role": "COMPLIANCE + BRAND",
        "approver_name": "Legal + Brand Team",
        "status": "locked",
        "risk": "—",
        "evidence": [],
        "note": "",
    },
    {
        "gate_number": 4,
        "title": "Launch",
        "approver_role": "SENIOR + FINANCE",
        "approver_name": "Director + Finance",
        "status": "locked",
        "risk": "—",
        "evidence": [],
        "note": "",
    },
]


def _ensure_gates(campaign_id: str) -> list[dict]:
    existing = _mem_filter("approval_gates", campaign_id=campaign_id)
    if existing:
        return sorted(existing, key=lambda g: g.get("gate_number", 0))
    now = datetime.utcnow().isoformat()
    gates = []
    for template in _DEFAULT_GATES:
        record = {
            "id": str(uuid.uuid4()),
            "campaign_id": campaign_id,
            "timestamp": None,
            "created_at": now,
            "updated_at": now,
            **template,
        }
        _mem_insert("approval_gates", record)
        gates.append(record)
    return gates


@router.get("/{campaign_id}", response_model=list[ApprovalGate])
async def list_approval_gates(campaign_id: str):
    gates = _ensure_gates(campaign_id)
    return [ApprovalGate(**g) for g in gates]


@router.post("/{campaign_id}/{gate_id}/action", response_model=ApprovalGate)
async def submit_approval_action(campaign_id: str, gate_id: str, action: ApprovalAction):
    row = _mem_get("approval_gates", gate_id)
    if not row or row.get("campaign_id") != campaign_id:
        raise HTTPException(status_code=404, detail="Approval gate not found")

    if action.action not in ("approve", "reject", "request_changes"):
        raise HTTPException(status_code=400, detail="action must be approve | reject | request_changes")

    status_map = {
        "approve": GateStatus.approved.value,
        "reject": GateStatus.rejected.value,
        "request_changes": GateStatus.changes_requested.value,
    }

    updates = {
        "status": status_map[action.action],
        "note": action.note,
        "timestamp": datetime.utcnow().isoformat(),
    }
    updated = _mem_update("approval_gates", gate_id, updates)

    # Unlock next gate if approved
    if action.action == "approve":
        gate_number = row.get("gate_number", 0)
        next_gates = [g for g in _mem_filter("approval_gates", campaign_id=campaign_id) if g.get("gate_number") == gate_number + 1]
        for ng in next_gates:
            _mem_update("approval_gates", ng["id"], {"status": GateStatus.pending.value})

    return ApprovalGate(**updated)
