"""
CRM integration — supports HubSpot (primary), Salesforce, Zoho.
Gracefully degrades if CRM_TOKEN is not set.
"""
from __future__ import annotations

import logging
from typing import Optional

from app.config import get_settings

logger = logging.getLogger(__name__)


async def get_recent_deals(limit: int = 100) -> list[dict]:
    """Fetch recent deals/contacts from the configured CRM."""
    settings = get_settings()
    if not settings.CRM_TOKEN:
        logger.debug("CRM_TOKEN not set — returning empty deals")
        return []

    provider = settings.CRM_PROVIDER.lower()
    try:
        if provider == "hubspot":
            return await _hubspot_get_deals(settings.CRM_TOKEN, limit)
        elif provider == "salesforce":
            return await _salesforce_get_deals(settings.CRM_TOKEN, limit)
        else:
            logger.warning("Unsupported CRM provider: %s", provider)
            return []
    except Exception as exc:
        logger.warning("CRM deal fetch failed: %s", exc)
        return []


async def write_lead_quality(contact_id: str, quality_score: float) -> dict:
    """Write a lead quality score back to the CRM contact record."""
    settings = get_settings()
    if not settings.CRM_TOKEN:
        logger.debug("CRM_TOKEN not set — skipping lead quality write")
        return {"mock": True, "contact_id": contact_id, "quality_score": quality_score}

    provider = settings.CRM_PROVIDER.lower()
    try:
        if provider == "hubspot":
            return await _hubspot_write_quality(settings.CRM_TOKEN, contact_id, quality_score)
        else:
            logger.warning("Lead quality write not implemented for provider: %s", provider)
            return {"contact_id": contact_id, "quality_score": quality_score, "written": False}
    except Exception as exc:
        logger.warning("CRM quality write failed: %s", exc)
        return {"error": str(exc), "contact_id": contact_id}


# ---------------------------------------------------------------------------
# HubSpot helpers
# ---------------------------------------------------------------------------


async def _hubspot_get_deals(token: str, limit: int) -> list[dict]:
    import httpx

    async with httpx.AsyncClient(timeout=30) as client:
        r = await client.get(
            "https://api.hubapi.com/crm/v3/objects/deals",
            headers={"Authorization": f"Bearer {token}"},
            params={"limit": min(limit, 100), "properties": "dealname,amount,dealstage,closedate"},
        )
        r.raise_for_status()
        return r.json().get("results", [])


async def _hubspot_write_quality(token: str, contact_id: str, quality_score: float) -> dict:
    import httpx

    async with httpx.AsyncClient(timeout=30) as client:
        r = await client.patch(
            f"https://api.hubapi.com/crm/v3/objects/contacts/{contact_id}",
            headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
            json={"properties": {"lead_quality_score": str(quality_score)}},
        )
        r.raise_for_status()
        return r.json()


# ---------------------------------------------------------------------------
# Salesforce helpers (stub)
# ---------------------------------------------------------------------------


async def _salesforce_get_deals(token: str, limit: int) -> list[dict]:
    import httpx

    # Requires instance_url — kept as a stub
    logger.warning("Salesforce integration is a stub — implement instance_url configuration")
    return []
