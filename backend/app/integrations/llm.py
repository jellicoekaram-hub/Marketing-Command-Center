"""
Anthropic Claude integration.

Every function gracefully degrades if ANTHROPIC_API_KEY is not set.
"""
from __future__ import annotations

import json
import logging
from typing import Any

from app.config import get_settings

logger = logging.getLogger(__name__)


def _get_client():
    settings = get_settings()
    if not settings.ANTHROPIC_API_KEY:
        return None
    import anthropic  # type: ignore

    return anthropic.AsyncAnthropic(api_key=settings.ANTHROPIC_API_KEY)


async def analyze_competitors(competitors: list[dict], product_brief: dict) -> dict:
    """Analyze competitor landscape and identify positioning gaps."""
    client = _get_client()
    if client is None:
        return {
            "insight": "AI analysis unavailable — ANTHROPIC_API_KEY not set",
            "dominant_hooks": [],
            "gap": "",
            "recommended_angle": "",
            "hook_lines": [],
        }

    settings = get_settings()
    prompt = f"""You are a senior performance marketing strategist. Analyze this competitor landscape for a real estate campaign.

Product brief: {json.dumps(product_brief, default=str)}
Competitors: {json.dumps(competitors[:20], default=str)}

Identify:
1. The dominant hook types being used
2. Any positioning gap no competitor is owning
3. Recommended differentiation angle (1 sentence)
4. Top 3 hook lines for the client to use

Return ONLY valid JSON (no markdown fences):
{{"insight": "string", "dominant_hooks": ["string"], "gap": "string", "recommended_angle": "string", "hook_lines": ["string"]}}"""

    try:
        message = await client.messages.create(
            model=settings.ANTHROPIC_MODEL,
            max_tokens=1024,
            messages=[{"role": "user", "content": prompt}],
        )
        text = message.content[0].text.strip()
        # Strip markdown fences if present
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        return json.loads(text)
    except Exception as exc:
        logger.warning("LLM competitor analysis failed: %s", exc)
        return {
            "insight": f"Analysis failed: {exc}",
            "dominant_hooks": [],
            "gap": "",
            "recommended_angle": "",
            "hook_lines": [],
        }


async def generate_creative_brief(campaign: dict, research: dict) -> dict:
    """Generate a full creative direction brief."""
    client = _get_client()
    if client is None:
        return {
            "central_idea": "AI brief unavailable — ANTHROPIC_API_KEY not set",
            "hooks": [],
            "ctas": [],
            "do_list": [],
            "avoid_list": [],
            "triggers": [],
        }

    settings = get_settings()
    prompt = f"""You are a senior creative strategist. Generate a creative brief for this campaign.

Campaign: {json.dumps(campaign, default=str)}
Research insights: {json.dumps(research, default=str)}

Return ONLY valid JSON:
{{
  "central_idea": "string",
  "hooks": ["string"],
  "ctas": ["string"],
  "do_list": ["string"],
  "avoid_list": ["string"],
  "triggers": ["string"]
}}"""

    try:
        message = await client.messages.create(
            model=settings.ANTHROPIC_MODEL,
            max_tokens=1500,
            messages=[{"role": "user", "content": prompt}],
        )
        text = message.content[0].text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        return json.loads(text)
    except Exception as exc:
        logger.warning("LLM creative brief generation failed: %s", exc)
        return {
            "central_idea": f"Brief generation failed: {exc}",
            "hooks": [],
            "ctas": [],
            "do_list": [],
            "avoid_list": [],
            "triggers": [],
        }


async def generate_optimization_recs(campaign_performance: list[dict]) -> list[dict]:
    """Analyze performance data and generate optimization recommendations."""
    client = _get_client()
    if client is None:
        return []

    settings = get_settings()
    prompt = f"""You are a performance marketing optimization expert.

Analyze these campaign performance metrics and generate actionable optimization recommendations.

Campaign data: {json.dumps(campaign_performance, default=str)}

Return ONLY valid JSON array (no markdown):
[
  {{
    "campaign_id": "string",
    "campaign_name": "string",
    "title": "string",
    "risk": "LOW|MEDIUM|HIGH",
    "estimated_impact": "string",
    "reason": "string",
    "before": "string",
    "after": "string",
    "approver_required": "string"
  }}
]"""

    try:
        message = await client.messages.create(
            model=settings.ANTHROPIC_MODEL,
            max_tokens=2048,
            messages=[{"role": "user", "content": prompt}],
        )
        text = message.content[0].text.strip()
        if text.startswith("```"):
            text = text.split("```")[1]
            if text.startswith("json"):
                text = text[4:]
        return json.loads(text)
    except Exception as exc:
        logger.warning("LLM optimization rec generation failed: %s", exc)
        return []
