from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel


class ValidationStatus(str, Enum):
    pending = "pending"
    pass_ = "pass"
    warn = "warn"
    fail = "fail"


class AssetStatus(str, Enum):
    required = "REQUIRED"
    uploaded = "UPLOADED"
    under_review = "UNDER REVIEW"
    approved = "APPROVED"
    rejected = "REJECTED"


class Asset(BaseModel):
    id: str
    campaign_id: str
    name: str
    format: str
    platform: str
    qty_required: int
    status: AssetStatus
    owner: str
    file_url: Optional[str] = None
    tech_status: ValidationStatus
    strategic_status: ValidationStatus
    compliance_status: ValidationStatus
    rejection_reason: Optional[str] = None
    created_at: datetime
    updated_at: datetime


class AssetCreate(BaseModel):
    name: str
    format: str = "image"
    platform: str = "Meta"
    qty_required: int = 1
    owner: str = "Creative Team"


class AssetUpdate(BaseModel):
    status: Optional[AssetStatus] = None
    file_url: Optional[str] = None
    owner: Optional[str] = None
    tech_status: Optional[ValidationStatus] = None
    strategic_status: Optional[ValidationStatus] = None
    compliance_status: Optional[ValidationStatus] = None
    rejection_reason: Optional[str] = None


class ValidationResult(BaseModel):
    asset_id: str
    tech_status: ValidationStatus
    strategic_status: ValidationStatus
    compliance_status: ValidationStatus
    notes: list[str]
