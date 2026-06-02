from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class CampaignStatus(str, Enum):
    live = "live"
    draft = "draft"
    paused = "paused"
    archived = "archived"


class Platform(str, Enum):
    google = "Google"
    meta = "Meta"


class WizardStep(int, Enum):
    product = 1
    research = 2
    competitors = 3
    strategy = 4
    creative = 5
    assets_req = 6
    assets_upload = 7
    build = 8
    approval = 9


class Campaign(BaseModel):
    id: str
    name: str
    product: str
    category: str
    target_market: str
    objective: str
    budget_total: float
    budget_days: int
    platforms: list[Platform]
    sales_capacity_agents: int
    sales_capacity_leads_per_week: int
    compliance_category: str
    status: CampaignStatus
    wizard_step: WizardStep
    created_at: datetime
    updated_at: datetime


class CampaignCreate(BaseModel):
    product: str
    category: str
    target_market: str
    objective: str
    budget_total: float
    budget_days: int
    platforms: list[Platform]
    sales_capacity_agents: int = 8
    sales_capacity_leads_per_week: int = 80
    compliance_category: str = "none"


class CampaignUpdate(BaseModel):
    name: Optional[str] = None
    product: Optional[str] = None
    category: Optional[str] = None
    target_market: Optional[str] = None
    objective: Optional[str] = None
    budget_total: Optional[float] = None
    budget_days: Optional[int] = None
    platforms: Optional[list[Platform]] = None
    sales_capacity_agents: Optional[int] = None
    sales_capacity_leads_per_week: Optional[int] = None
    compliance_category: Optional[str] = None
    status: Optional[CampaignStatus] = None
    wizard_step: Optional[WizardStep] = None


class WizardStepAdvance(BaseModel):
    step: WizardStep
