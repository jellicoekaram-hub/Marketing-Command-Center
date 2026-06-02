from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel


class GateStatus(str, Enum):
    approved = "approved"
    pending = "pending"
    locked = "locked"
    rejected = "rejected"
    changes_requested = "changes_requested"


class RiskLevel(str, Enum):
    low = "LOW"
    medium = "MEDIUM"
    high = "HIGH"
    none = "—"


class ApprovalGate(BaseModel):
    id: str
    campaign_id: str
    gate_number: int
    title: str
    approver_role: str
    approver_name: str
    status: GateStatus
    risk: str
    evidence: list[str]
    note: str
    timestamp: Optional[datetime] = None


class ApprovalAction(BaseModel):
    gate_id: str
    action: str  # approve | reject | request_changes
    note: str = ""
    approver_email: str = ""
