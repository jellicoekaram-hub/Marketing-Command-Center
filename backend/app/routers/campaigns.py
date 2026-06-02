from __future__ import annotations

import uuid
from datetime import datetime
from typing import Any

from fastapi import APIRouter, HTTPException

from app.database import _mem_delete, _mem_get, _mem_insert, _mem_list, _mem_update
from app.models.campaign import (
    Campaign,
    CampaignCreate,
    CampaignStatus,
    CampaignUpdate,
    WizardStep,
    WizardStepAdvance,
)

router = APIRouter(prefix="/api/campaigns", tags=["campaigns"])


def _to_campaign(row: dict) -> Campaign:
    return Campaign(**row)


@router.get("", response_model=list[Campaign])
async def list_campaigns():
    rows = _mem_list("campaigns")
    return [Campaign(**r) for r in rows]


@router.post("", response_model=Campaign, status_code=201)
async def create_campaign(data: CampaignCreate):
    now = datetime.utcnow()
    product_slug = data.product.upper().replace(" ", "_")[:20]
    platform_slug = "_".join(p.value.upper() for p in data.platforms)
    name = f"{platform_slug}_{product_slug}_{data.target_market.upper()[:3]}"
    record = {
        "id": str(uuid.uuid4()),
        "name": name,
        "product": data.product,
        "category": data.category,
        "target_market": data.target_market,
        "objective": data.objective,
        "budget_total": data.budget_total,
        "budget_days": data.budget_days,
        "platforms": [p.value for p in data.platforms],
        "sales_capacity_agents": data.sales_capacity_agents,
        "sales_capacity_leads_per_week": data.sales_capacity_leads_per_week,
        "compliance_category": data.compliance_category,
        "status": CampaignStatus.draft.value,
        "wizard_step": WizardStep.product.value,
        "created_at": now.isoformat(),
        "updated_at": now.isoformat(),
    }
    _mem_insert("campaigns", record)
    return Campaign(**record)


@router.get("/{campaign_id}", response_model=Campaign)
async def get_campaign(campaign_id: str):
    row = _mem_get("campaigns", campaign_id)
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")
    return Campaign(**row)


@router.patch("/{campaign_id}", response_model=Campaign)
async def update_campaign(campaign_id: str, data: CampaignUpdate):
    row = _mem_get("campaigns", campaign_id)
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")
    updates = {k: v for k, v in data.model_dump().items() if v is not None}
    # Serialize enums
    if "platforms" in updates:
        updates["platforms"] = [p.value if hasattr(p, "value") else p for p in updates["platforms"]]
    if "status" in updates and hasattr(updates["status"], "value"):
        updates["status"] = updates["status"].value
    if "wizard_step" in updates and hasattr(updates["wizard_step"], "value"):
        updates["wizard_step"] = updates["wizard_step"].value
    updated = _mem_update("campaigns", campaign_id, updates)
    return Campaign(**updated)


@router.patch("/{campaign_id}/step", response_model=Campaign)
async def advance_wizard_step(campaign_id: str, data: WizardStepAdvance):
    row = _mem_get("campaigns", campaign_id)
    if not row:
        raise HTTPException(status_code=404, detail="Campaign not found")
    updated = _mem_update("campaigns", campaign_id, {"wizard_step": data.step.value})
    return Campaign(**updated)


@router.delete("/{campaign_id}", status_code=204)
async def delete_campaign(campaign_id: str):
    deleted = _mem_delete("campaigns", campaign_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Campaign not found")
