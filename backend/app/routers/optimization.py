from __future__ import annotations

import uuid
from datetime import datetime

from fastapi import APIRouter, HTTPException

from app.database import _mem_get, _mem_insert, _mem_list, _mem_update
from app.models.governance import OptimizationAction, OptimizationRec

router = APIRouter(prefix="/api/optimization", tags=["optimization"])

_SEED_RECS = [
    {
        "campaign_id": "1",
        "title": "Scale META_LeadGen +20% budget",
        "campaign_name": "META_LeadGen_ProjectX_AUH",
        "risk": "LOW",
        "estimated_impact": "-AED 22 CPL",
        "reason": "CPL 16% below target for 7 consecutive days. Audience still large (2.1M untapped).",
        "before": "Daily budget: AED 613",
        "after": "Daily budget: AED 736",
        "approver_required": "Marketing Manager",
        "status": "pending",
    },
    {
        "campaign_id": "2",
        "title": "Add 12 negative keywords to GOOGLE_Search",
        "campaign_name": "GOOGLE_Search_ProjectX_DXB",
        "risk": "LOW",
        "estimated_impact": "-AED 18 CPL",
        "reason": "Search term report shows 23% of clicks from non-buyer intent queries.",
        "before": "No negatives applied",
        "after": "12 negatives: [rental, furnished, job, careers, ...]",
        "approver_required": "Marketing Manager",
        "status": "pending",
    },
    {
        "campaign_id": "4",
        "title": "Pause GOOGLE_PMax — restructure needed",
        "campaign_name": "GOOGLE_PMax_ProjectX_AUH",
        "risk": "HIGH",
        "estimated_impact": "Save AED 4.9K/wk",
        "reason": "QCPL AED 718 vs target AED 400. Restructure as Search + Display split.",
        "before": "PMax: AED 497/day active",
        "after": "Paused · New structure pending",
        "approver_required": "Senior Marketing Manager",
        "status": "pending",
    },
]


def _ensure_seed():
    if not _mem_list("optimization_recs"):
        now = datetime.utcnow().isoformat()
        for seed in _SEED_RECS:
            _mem_insert("optimization_recs", {
                "id": str(uuid.uuid4()),
                "created_at": now,
                **seed,
            })


@router.get("", response_model=list[OptimizationRec])
async def list_recs():
    _ensure_seed()
    return [OptimizationRec(**r) for r in _mem_list("optimization_recs")]


@router.post("/generate")
async def generate_recs():
    """Trigger AI recommendation generation from live performance data."""
    from app.integrations import llm
    from app.routers.monitoring import _MOCK_CAMPAIGNS

    recs = await llm.generate_optimization_recs(_MOCK_CAMPAIGNS)
    now = datetime.utcnow().isoformat()
    inserted = []
    for rec in recs:
        record = {
            "id": str(uuid.uuid4()),
            "created_at": now,
            "campaign_id": rec.get("campaign_id", ""),
            "campaign_name": rec.get("campaign_name", ""),
            "title": rec.get("title", ""),
            "risk": rec.get("risk", "LOW"),
            "estimated_impact": rec.get("estimated_impact", ""),
            "reason": rec.get("reason", ""),
            "before": rec.get("before", ""),
            "after": rec.get("after", ""),
            "approver_required": rec.get("approver_required", "Marketing Manager"),
            "status": "pending",
        }
        _mem_insert("optimization_recs", record)
        inserted.append(record)
    return {"generated": len(inserted), "recs": inserted}


@router.post("/{rec_id}/action", response_model=OptimizationRec)
async def action_rec(rec_id: str, action: OptimizationAction):
    row = _mem_get("optimization_recs", rec_id)
    if not row:
        raise HTTPException(status_code=404, detail="Recommendation not found")
    if action.action not in ("approve", "reject"):
        raise HTTPException(status_code=400, detail="action must be approve | reject")
    updated = _mem_update("optimization_recs", rec_id, {"status": action.action + "d"})
    return OptimizationRec(**updated)
