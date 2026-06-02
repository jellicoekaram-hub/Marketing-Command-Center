from __future__ import annotations

from fastapi import APIRouter, Query

from app.database import _mem_filter, _mem_list
from app.models.governance import GovernanceLog

router = APIRouter(prefix="/api/governance", tags=["governance"])


@router.get("", response_model=list[GovernanceLog])
async def list_governance_logs(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
):
    all_logs = _mem_list("governance_logs")
    start = (page - 1) * page_size
    end = start + page_size
    return [GovernanceLog(**r) for r in all_logs[start:end]]


@router.get("/campaign/{campaign_id}", response_model=list[GovernanceLog])
async def list_governance_by_campaign(campaign_id: str):
    rows = _mem_filter("governance_logs", campaign_id=campaign_id)
    return [GovernanceLog(**r) for r in rows]
