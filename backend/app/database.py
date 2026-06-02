"""
Database layer.
- If DATABASE_URL is set: uses asyncpg connection pool.
- If DATABASE_URL is empty: falls back to in-memory dict store so the app
  boots and is fully testable without a database.
"""
from __future__ import annotations

import asyncio
import contextlib
import logging
import uuid
from datetime import datetime
from typing import Any, AsyncIterator, Optional

from app.config import get_settings

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# In-memory fallback store
# ---------------------------------------------------------------------------

_store: dict[str, list[dict]] = {
    "campaigns": [],
    "research_runs": [],
    "competitors": [],
    "assets": [],
    "approval_gates": [],
    "governance_logs": [],
    "optimization_recs": [],
    "campaign_learnings": [],
}

# ---------------------------------------------------------------------------
# asyncpg pool (lazy-initialised)
# ---------------------------------------------------------------------------

_pool = None


async def _get_pool():
    global _pool
    if _pool is not None:
        return _pool
    settings = get_settings()
    if not settings.DATABASE_URL:
        return None
    try:
        import asyncpg  # type: ignore

        _pool = await asyncpg.create_pool(settings.DATABASE_URL, min_size=2, max_size=10)
        logger.info("asyncpg pool created")
    except Exception as exc:
        logger.warning("Could not connect to database, using in-memory store: %s", exc)
        _pool = None
    return _pool


# ---------------------------------------------------------------------------
# Public helpers
# ---------------------------------------------------------------------------


@contextlib.asynccontextmanager
async def get_db() -> AsyncIterator[Any]:
    """Yield a DB connection or None (in-memory mode)."""
    pool = await _get_pool()
    if pool is None:
        yield None
        return
    async with pool.acquire() as conn:
        yield conn


async def execute(query: str, *args) -> str:
    async with get_db() as conn:
        if conn is None:
            return "OK"
        return await conn.execute(query, *args)


async def fetch(query: str, *args) -> list[dict]:
    async with get_db() as conn:
        if conn is None:
            return []
        rows = await conn.fetch(query, *args)
        return [dict(r) for r in rows]


async def fetchrow(query: str, *args) -> Optional[dict]:
    async with get_db() as conn:
        if conn is None:
            return None
        row = await conn.fetchrow(query, *args)
        return dict(row) if row else None


# ---------------------------------------------------------------------------
# In-memory CRUD helpers used by routers when no DB is configured
# ---------------------------------------------------------------------------


def _mem_list(table: str) -> list[dict]:
    return list(_store.get(table, []))


def _mem_get(table: str, record_id: str) -> Optional[dict]:
    for row in _store.get(table, []):
        if row.get("id") == record_id:
            return row
    return None


def _mem_insert(table: str, record: dict) -> dict:
    if "id" not in record:
        record["id"] = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    record.setdefault("created_at", now)
    record.setdefault("updated_at", now)
    _store.setdefault(table, []).append(record)
    return record


def _mem_update(table: str, record_id: str, updates: dict) -> Optional[dict]:
    for row in _store.get(table, []):
        if row.get("id") == record_id:
            row.update(updates)
            row["updated_at"] = datetime.utcnow().isoformat()
            return row
    return None


def _mem_delete(table: str, record_id: str) -> bool:
    original = _store.get(table, [])
    filtered = [r for r in original if r.get("id") != record_id]
    _store[table] = filtered
    return len(filtered) < len(original)


def _mem_filter(table: str, **kwargs) -> list[dict]:
    results = []
    for row in _store.get(table, []):
        if all(row.get(k) == v for k, v in kwargs.items()):
            results.append(row)
    return results


async def log_governance(
    campaign_id: str,
    action: str,
    platform: str,
    before: dict,
    after: dict,
    approver: str,
    approval_id: str,
    risk_level: str = "MEDIUM",
    note: str = "",
) -> dict:
    """Insert a governance log entry (in-memory or DB)."""
    record = {
        "id": str(uuid.uuid4()),
        "campaign_id": campaign_id,
        "action": action,
        "platform": platform,
        "before": before,
        "after": after,
        "approver": approver,
        "approval_id": approval_id,
        "timestamp": datetime.utcnow().isoformat(),
        "risk_level": risk_level,
        "note": note,
    }
    pool = await _get_pool()
    if pool is None:
        _mem_insert("governance_logs", record)
        return record
    async with pool.acquire() as conn:
        await conn.execute(
            """
            INSERT INTO governance_logs
              (id, campaign_id, action, platform, before_state, after_state,
               approver, approval_id, timestamp, risk_level, note)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            """,
            record["id"],
            campaign_id,
            action,
            platform,
            str(before),
            str(after),
            approver,
            approval_id,
            datetime.utcnow(),
            risk_level,
            note,
        )
    return record
