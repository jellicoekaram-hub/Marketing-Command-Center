"""
Google Ads API integration.

All mutate operations:
  1. Require a valid approval_id
  2. Log to governance BEFORE executing
  3. Create/activate campaigns in PAUSED state

Gracefully degrades to mock data if GOOGLE_ADS_DEVELOPER_TOKEN is not set.
"""
from __future__ import annotations

import logging
from typing import Any

from app.config import get_settings

logger = logging.getLogger(__name__)

_MOCK_PERFORMANCE = [
    {
        "id": "2",
        "name": "GOOGLE_Search_ProjectX_DXB",
        "platform": "Google",
        "spend_raw": 22100,
        "cpl_raw": 184,
        "qcpl_raw": 412,
        "status": "Watch",
        "leads": 120,
        "qualified": 54,
    },
    {
        "id": "4",
        "name": "GOOGLE_PMax_ProjectX_AUH",
        "platform": "Google",
        "spend_raw": 14900,
        "cpl_raw": 312,
        "qcpl_raw": 718,
        "status": "Critical",
        "leads": 48,
        "qualified": 21,
    },
]


async def get_campaign_performance(campaign_ids: list[str]) -> list[dict]:
    """Read campaign performance via GAQL. Returns mock data if token not set."""
    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        logger.debug("GOOGLE_ADS_DEVELOPER_TOKEN not set — returning mock performance data")
        if campaign_ids:
            return [c for c in _MOCK_PERFORMANCE if c["id"] in campaign_ids]
        return _MOCK_PERFORMANCE

    try:
        # Real implementation would use google-ads-python library:
        # from google.ads.googleads.client import GoogleAdsClient
        # client = GoogleAdsClient.load_from_dict({...})
        # ga_service = client.get_service("GoogleAdsService")
        # query = f"""
        #     SELECT campaign.id, campaign.name, metrics.cost_micros,
        #            metrics.conversions, metrics.clicks
        #     FROM campaign
        #     WHERE campaign.resource_name IN ({','.join(campaign_ids)})
        #     AND segments.date DURING LAST_30_DAYS
        # """
        # response = ga_service.search(customer_id=settings.GOOGLE_ADS_LOGIN_CUSTOMER_ID, query=query)
        # return [_row_to_dict(row) for row in response]
        logger.info("Google Ads API not fully configured — returning mock data")
        return _MOCK_PERFORMANCE
    except Exception as exc:
        logger.warning("Google Ads performance fetch failed: %s", exc)
        return _MOCK_PERFORMANCE


async def create_campaign(campaign_data: dict, approval_id: str, approver: str) -> dict:
    """Create a PAUSED Google Ads campaign — requires prior approval."""
    from app.database import _mem_get, log_governance

    # Validate approval exists
    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    # Log governance BEFORE executing
    await log_governance(
        campaign_id=campaign_data.get("campaign_id", ""),
        action="create_google_campaign",
        platform="Google Ads",
        before={},
        after={**campaign_data, "status": "PAUSED"},
        approver=approver,
        approval_id=approval_id,
        risk_level="MEDIUM",
        note=f"Campaign created PAUSED by {approver}",
    )

    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        logger.info("Mock: Would create PAUSED Google Ads campaign: %s", campaign_data.get("name"))
        return {
            "resource_name": f"customers/mock/campaigns/mock_{campaign_data.get('name', 'new')}",
            "status": "PAUSED",
            "mock": True,
        }

    # Real implementation here
    raise NotImplementedError("Google Ads campaign creation requires google-ads-python library")


async def pause_campaign(campaign_id: str, approval_id: str, approver: str) -> dict:
    """Pause a live Google Ads campaign — requires approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_id,
        action="pause_google_campaign",
        platform="Google Ads",
        before={"status": "ENABLED"},
        after={"status": "PAUSED"},
        approver=approver,
        approval_id=approval_id,
        risk_level="HIGH",
        note=f"Campaign paused by {approver}",
    )

    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        logger.info("Mock: Would pause Google Ads campaign %s", campaign_id)
        return {"campaign_id": campaign_id, "status": "PAUSED", "mock": True}

    raise NotImplementedError("Pause requires google-ads-python library")


async def set_budget(
    campaign_id: str,
    new_budget_micros: int,
    approval_id: str,
    approver: str,
) -> dict:
    """Change campaign daily budget — requires approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_id,
        action="set_google_budget",
        platform="Google Ads",
        before={},
        after={"budget_micros": new_budget_micros},
        approver=approver,
        approval_id=approval_id,
        risk_level="MEDIUM",
        note=f"Budget changed to {new_budget_micros} micros by {approver}",
    )

    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        logger.info("Mock: Would set budget for campaign %s to %s micros", campaign_id, new_budget_micros)
        return {"campaign_id": campaign_id, "budget_micros": new_budget_micros, "mock": True}

    raise NotImplementedError("Budget change requires google-ads-python library")


async def add_keywords(campaign_id: str, keywords: list[str], approval_id: str, approver: str) -> dict:
    """Add keywords to a campaign — requires approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_id,
        action="add_google_keywords",
        platform="Google Ads",
        before={},
        after={"keywords": keywords},
        approver=approver,
        approval_id=approval_id,
        risk_level="LOW",
        note=f"Added {len(keywords)} keywords by {approver}",
    )

    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        return {"campaign_id": campaign_id, "added": keywords, "mock": True}

    raise NotImplementedError("Keyword management requires google-ads-python library")


async def add_negatives(campaign_id: str, negatives: list[str], approval_id: str, approver: str) -> dict:
    """Add negative keywords to a campaign — requires approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_id,
        action="add_google_negatives",
        platform="Google Ads",
        before={},
        after={"negatives": negatives},
        approver=approver,
        approval_id=approval_id,
        risk_level="LOW",
        note=f"Added {len(negatives)} negative keywords by {approver}",
    )

    settings = get_settings()
    if not settings.GOOGLE_ADS_DEVELOPER_TOKEN:
        return {"campaign_id": campaign_id, "added_negatives": negatives, "mock": True}

    raise NotImplementedError("Negative keyword management requires google-ads-python library")
