from __future__ import annotations

import uuid
from datetime import datetime

from fastapi import APIRouter, HTTPException

from app.database import _mem_filter, _mem_get, _mem_insert, _mem_update
from app.models.asset import Asset, AssetCreate, AssetUpdate, ValidationResult, ValidationStatus

router = APIRouter(prefix="/api/assets", tags=["assets"])


@router.get("/{campaign_id}", response_model=list[Asset])
async def list_assets(campaign_id: str):
    rows = _mem_filter("assets", campaign_id=campaign_id)
    return [Asset(**r) for r in rows]


@router.post("/{campaign_id}", response_model=Asset, status_code=201)
async def create_asset(campaign_id: str, data: AssetCreate):
    now = datetime.utcnow().isoformat()
    record = {
        "id": str(uuid.uuid4()),
        "campaign_id": campaign_id,
        "name": data.name,
        "format": data.format,
        "platform": data.platform,
        "qty_required": data.qty_required,
        "status": "REQUIRED",
        "owner": data.owner,
        "file_url": None,
        "tech_status": "pending",
        "strategic_status": "pending",
        "compliance_status": "pending",
        "rejection_reason": None,
        "created_at": now,
        "updated_at": now,
    }
    _mem_insert("assets", record)
    return Asset(**record)


@router.patch("/{campaign_id}/{asset_id}", response_model=Asset)
async def update_asset(campaign_id: str, asset_id: str, data: AssetUpdate):
    row = _mem_get("assets", asset_id)
    if not row or row.get("campaign_id") != campaign_id:
        raise HTTPException(status_code=404, detail="Asset not found")
    updates = {k: v.value if hasattr(v, "value") else v for k, v in data.model_dump().items() if v is not None}
    updated = _mem_update("assets", asset_id, updates)
    return Asset(**updated)


@router.post("/{campaign_id}/{asset_id}/validate", response_model=ValidationResult)
async def validate_asset(campaign_id: str, asset_id: str):
    """Trigger 3-layer validation: technical, strategic, compliance."""
    row = _mem_get("assets", asset_id)
    if not row or row.get("campaign_id") != campaign_id:
        raise HTTPException(status_code=404, detail="Asset not found")

    # Simulate validation logic
    file_url = row.get("file_url")
    notes: list[str] = []

    if not file_url:
        tech_status = ValidationStatus.fail
        notes.append("No file uploaded")
        strategic_status = ValidationStatus.pending
        compliance_status = ValidationStatus.pending
    else:
        # Basic heuristic: assume pass for uploaded files
        tech_status = ValidationStatus.pass_
        strategic_status = ValidationStatus.pass_
        compliance_status = ValidationStatus.pass_
        notes.append("File present — automated validation passed")

    _mem_update(
        "assets",
        asset_id,
        {
            "tech_status": tech_status.value,
            "strategic_status": strategic_status.value,
            "compliance_status": compliance_status.value,
            "status": "UNDER REVIEW" if file_url else "REQUIRED",
        },
    )

    return ValidationResult(
        asset_id=asset_id,
        tech_status=tech_status,
        strategic_status=strategic_status,
        compliance_status=compliance_status,
        notes=notes,
    )
