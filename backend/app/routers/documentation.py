from __future__ import annotations

import base64
import json
from datetime import datetime

from fastapi import APIRouter, HTTPException

from app.database import _mem_filter, _mem_get

router = APIRouter(prefix="/api/documentation", tags=["documentation"])


def _build_report(campaign_id: str) -> dict:
    campaign = _mem_get("campaigns", campaign_id)
    competitors = _mem_filter("competitors", campaign_id=campaign_id)
    approvals = _mem_filter("approval_gates", campaign_id=campaign_id)
    assets = _mem_filter("assets", campaign_id=campaign_id)
    governance = _mem_filter("governance_logs", campaign_id=campaign_id)

    return {
        "campaign_id": campaign_id,
        "generated_at": datetime.utcnow().isoformat(),
        "campaign": campaign,
        "summary": {
            "total_competitors_analyzed": len(competitors),
            "assets_approved": len([a for a in assets if a.get("status") == "APPROVED"]),
            "assets_total": len(assets),
            "gates_approved": len([g for g in approvals if g.get("status") == "approved"]),
            "gates_total": len(approvals),
            "governance_actions": len(governance),
        },
        "competitors": competitors[:10],
        "approval_gates": approvals,
        "key_learnings": [
            "Competitor landscape heavily weighted toward payment plan hooks.",
            "Urgency messaging performing strongly on Meta placements.",
            "Brand differentiation opportunity in lifestyle + investment angle.",
        ],
        "recommendations": [
            "Test payment plan creative against lifestyle creative in A/B.",
            "Add urgency overlay to top-performing static banners.",
            "Develop dedicated investor audience segment.",
        ],
    }


@router.get("/{campaign_id}")
async def get_learning_report(campaign_id: str):
    return _build_report(campaign_id)


@router.post("/{campaign_id}/export")
async def export_learning_report(campaign_id: str):
    """Generate a JSON-based export (base64-encoded for downstream PDF rendering)."""
    report = _build_report(campaign_id)
    report_json = json.dumps(report, indent=2, default=str)
    encoded = base64.b64encode(report_json.encode()).decode()
    return {
        "format": "json",
        "base64": encoded,
        "filename": f"campaign_{campaign_id}_learning_report.json",
    }
