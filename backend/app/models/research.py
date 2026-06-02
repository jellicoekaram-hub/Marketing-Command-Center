from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Optional

from pydantic import BaseModel


class CompetitorType(str, Enum):
    direct = "Direct"
    indirect = "Indirect"


class HookType(str, Enum):
    payment_plan = "Payment plan"
    urgency = "Urgency"
    luxury = "Luxury"
    lifestyle = "Lifestyle"
    investment = "Investment"
    other = "Other"


class Competitor(BaseModel):
    id: str
    campaign_id: str
    name: str
    ad_copy: str
    type: CompetitorType
    hook_type: HookType
    similarity: int
    platforms: list[str]
    first_seen: datetime
    last_seen: datetime
    raw_data: dict


class CompetitorUpdate(BaseModel):
    type: Optional[CompetitorType] = None
    hook_type: Optional[HookType] = None


class ResearchRun(BaseModel):
    id: str
    campaign_id: str
    status: str  # pending | running | completed | failed
    started_at: datetime
    completed_at: Optional[datetime] = None
    sources: list[str]
    competitor_count: int
    ai_insight: Optional[str] = None
