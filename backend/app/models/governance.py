from __future__ import annotations

from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class GovernanceLog(BaseModel):
    id: str
    campaign_id: str
    action: str
    platform: str
    before: dict
    after: dict
    approver: str
    approval_id: str
    timestamp: datetime
    risk_level: str
    note: str


class OptimizationRec(BaseModel):
    id: str
    campaign_id: str
    title: str
    campaign_name: str
    risk: str
    estimated_impact: str
    reason: str
    before: str
    after: str
    approver_required: str
    status: str  # pending | approved | rejected
    created_at: datetime


class OptimizationAction(BaseModel):
    action: str  # approve | reject
    note: str = ""
    approver_email: str = ""
