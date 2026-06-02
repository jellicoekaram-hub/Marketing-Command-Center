"""
Meta Marketing API integration.

All mutate operations require an approval_id and are governance-logged.
Campaigns are ALWAYS created PAUSED.
Gracefully degrades to mock data if META_TOKEN is not set.
"""
from __future__ import annotations

import logging

from app.config import get_settings

logger = logging.getLogger(__name__)

_MOCK_PERFORMANCE = [
    {
        "id": "1",
        "name": "META_LeadGen_ProjectX_AUH",
        "platform": "Meta",
        "spend_raw": 18400,
        "cpl_raw": 132,
        "qcpl_raw": 298,
        "status": "Healthy",
        "leads": 139,
        "qualified": 62,
    },
    {
        "id": "3",
        "name": "META_Retarget_ProjectX_UAE",
        "platform": "Meta",
        "spend_raw": 8700,
        "cpl_raw": 142,
        "qcpl_raw": 322,
        "status": "Healthy",
        "leads": 61,
        "qualified": 27,
    },
]


async def get_campaign_performance(campaign_ids: list[str]) -> list[dict]:
    """Read campaign insights from Meta. Returns mock if META_TOKEN not set."""
    settings = get_settings()
    if not settings.META_TOKEN:
        logger.debug("META_TOKEN not set — returning mock Meta performance data")
        if campaign_ids:
            return [c for c in _MOCK_PERFORMANCE if c["id"] in campaign_ids]
        return _MOCK_PERFORMANCE

    try:
        import httpx

        results = []
        async with httpx.AsyncClient(timeout=30) as client:
            for cid in campaign_ids:
                url = f"https://graph.facebook.com/v19.0/{cid}/insights"
                r = await client.get(
                    url,
                    params={
                        "access_token": settings.META_TOKEN,
                        "fields": "spend,actions,cost_per_action_type",
                        "date_preset": "last_30_days",
                    },
                )
                if r.status_code == 200:
                    data = r.json().get("data", [])
                    if data:
                        results.append({"id": cid, **data[0]})
        return results or _MOCK_PERFORMANCE
    except Exception as exc:
        logger.warning("Meta insights fetch failed: %s", exc)
        return _MOCK_PERFORMANCE


async def create_campaign(campaign_data: dict, approval_id: str, approver: str) -> dict:
    """Create a PAUSED Meta campaign — requires prior approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_data.get("campaign_id", ""),
        action="create_meta_campaign",
        platform="Meta",
        before={},
        after={**campaign_data, "status": "PAUSED"},
        approver=approver,
        approval_id=approval_id,
        risk_level="MEDIUM",
        note=f"Campaign created PAUSED by {approver}",
    )

    settings = get_settings()
    if not settings.META_TOKEN:
        logger.info("Mock: Would create PAUSED Meta campaign: %s", campaign_data.get("name"))
        return {
            "id": f"mock_{campaign_data.get('name', 'new')}",
            "status": "PAUSED",
            "mock": True,
        }

    try:
        import httpx

        async with httpx.AsyncClient(timeout=30) as client:
            r = await client.post(
                f"https://graph.facebook.com/v19.0/act_{settings.META_AD_ACCOUNT_ID}/campaigns",
                json={
                    "name": campaign_data.get("name"),
                    "objective": campaign_data.get("objective", "LEAD_GENERATION"),
                    "status": "PAUSED",
                    "special_ad_categories": [],
                    "access_token": settings.META_TOKEN,
                },
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.error("Meta campaign creation failed: %s", exc)
        raise


async def pause_campaign(campaign_id: str, approval_id: str, approver: str) -> dict:
    """Pause a live Meta campaign — requires approval."""
    from app.database import _mem_get, log_governance

    approval = _mem_get("approval_gates", approval_id)
    if not approval or approval.get("status") != "approved":
        raise ValueError(f"Approval {approval_id} not found or not approved")

    await log_governance(
        campaign_id=campaign_id,
        action="pause_meta_campaign",
        platform="Meta",
        before={"status": "ACTIVE"},
        after={"status": "PAUSED"},
        approver=approver,
        approval_id=approval_id,
        risk_level="HIGH",
        note=f"Campaign paused by {approver}",
    )

    settings = get_settings()
    if not settings.META_TOKEN:
        logger.info("Mock: Would pause Meta campaign %s", campaign_id)
        return {"id": campaign_id, "status": "PAUSED", "mock": True}

    try:
        import httpx

        async with httpx.AsyncClient(timeout=30) as client:
            r = await client.post(
                f"https://graph.facebook.com/v19.0/{campaign_id}",
                json={"status": "PAUSED", "access_token": settings.META_TOKEN},
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.error("Meta campaign pause failed: %s", exc)
        raise


async def get_insights(campaign_id: str, date_preset: str = "last_30_days") -> dict:
    """Get detailed campaign insights."""
    settings = get_settings()
    if not settings.META_TOKEN:
        return {"mock": True, "campaign_id": campaign_id, "date_preset": date_preset}

    try:
        import httpx

        async with httpx.AsyncClient(timeout=30) as client:
            r = await client.get(
                f"https://graph.facebook.com/v19.0/{campaign_id}/insights",
                params={
                    "access_token": settings.META_TOKEN,
                    "fields": "spend,impressions,clicks,actions,cost_per_action_type,reach,frequency",
                    "date_preset": date_preset,
                },
            )
            r.raise_for_status()
            return r.json()
    except Exception as exc:
        logger.warning("Meta insights fetch failed for %s: %s", campaign_id, exc)
        return {"error": str(exc), "campaign_id": campaign_id}
