-- ============================================================
-- Marketing Command Center — Postgres Schema (Supabase)
-- ============================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------
-- campaigns
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS campaigns (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name            TEXT NOT NULL,
    product         TEXT NOT NULL,
    category        TEXT NOT NULL,
    target_market   TEXT NOT NULL,
    objective       TEXT NOT NULL,
    budget_total    NUMERIC(12,2) NOT NULL DEFAULT 0,
    budget_days     INTEGER NOT NULL DEFAULT 30,
    platforms       TEXT[] NOT NULL DEFAULT '{}',
    sales_capacity_agents           INTEGER NOT NULL DEFAULT 8,
    sales_capacity_leads_per_week   INTEGER NOT NULL DEFAULT 80,
    compliance_category TEXT NOT NULL DEFAULT 'none',
    status          TEXT NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('live','draft','paused','archived')),
    wizard_step     INTEGER NOT NULL DEFAULT 1 CHECK (wizard_step BETWEEN 1 AND 9),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_campaigns_status ON campaigns (status);

-- ------------------------------------------------------------
-- research_runs
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS research_runs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id     UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    status          TEXT NOT NULL DEFAULT 'pending'
                    CHECK (status IN ('pending','running','completed','failed')),
    started_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    completed_at    TIMESTAMPTZ,
    sources         TEXT[] NOT NULL DEFAULT '{}',
    competitor_count INTEGER NOT NULL DEFAULT 0,
    ai_insight      TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_research_runs_campaign ON research_runs (campaign_id);

-- ------------------------------------------------------------
-- competitors
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS competitors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id     UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    name            TEXT NOT NULL,
    ad_copy         TEXT NOT NULL DEFAULT '',
    type            TEXT NOT NULL DEFAULT 'Direct'
                    CHECK (type IN ('Direct','Indirect')),
    hook_type       TEXT NOT NULL DEFAULT 'Other'
                    CHECK (hook_type IN ('Payment plan','Urgency','Luxury','Lifestyle','Investment','Other')),
    similarity      INTEGER NOT NULL DEFAULT 50 CHECK (similarity BETWEEN 0 AND 100),
    platforms       TEXT[] NOT NULL DEFAULT '{}',
    first_seen      TIMESTAMPTZ NOT NULL DEFAULT now(),
    last_seen       TIMESTAMPTZ NOT NULL DEFAULT now(),
    raw_data        JSONB NOT NULL DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_competitors_campaign ON competitors (campaign_id);
CREATE INDEX IF NOT EXISTS idx_competitors_type ON competitors (type);

-- ------------------------------------------------------------
-- assets
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS assets (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id         UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    name                TEXT NOT NULL,
    format              TEXT NOT NULL DEFAULT 'image',
    platform            TEXT NOT NULL DEFAULT 'Meta',
    qty_required        INTEGER NOT NULL DEFAULT 1,
    status              TEXT NOT NULL DEFAULT 'REQUIRED'
                        CHECK (status IN ('REQUIRED','UPLOADED','UNDER REVIEW','APPROVED','REJECTED')),
    owner               TEXT NOT NULL DEFAULT 'Creative Team',
    file_url            TEXT,
    tech_status         TEXT NOT NULL DEFAULT 'pending'
                        CHECK (tech_status IN ('pending','pass','warn','fail')),
    strategic_status    TEXT NOT NULL DEFAULT 'pending'
                        CHECK (strategic_status IN ('pending','pass','warn','fail')),
    compliance_status   TEXT NOT NULL DEFAULT 'pending'
                        CHECK (compliance_status IN ('pending','pass','warn','fail')),
    rejection_reason    TEXT,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_assets_campaign ON assets (campaign_id);
CREATE INDEX IF NOT EXISTS idx_assets_status ON assets (status);

-- ------------------------------------------------------------
-- approval_gates
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS approval_gates (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id     UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    gate_number     INTEGER NOT NULL CHECK (gate_number BETWEEN 1 AND 4),
    title           TEXT NOT NULL,
    approver_role   TEXT NOT NULL,
    approver_name   TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'locked'
                    CHECK (status IN ('approved','pending','locked','rejected','changes_requested')),
    risk            TEXT NOT NULL DEFAULT '—',
    evidence        TEXT[] NOT NULL DEFAULT '{}',
    note            TEXT NOT NULL DEFAULT '',
    timestamp       TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (campaign_id, gate_number)
);

CREATE INDEX IF NOT EXISTS idx_approval_gates_campaign ON approval_gates (campaign_id);
CREATE INDEX IF NOT EXISTS idx_approval_gates_status ON approval_gates (status);

-- ------------------------------------------------------------
-- governance_logs
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS governance_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id     TEXT NOT NULL,
    action          TEXT NOT NULL,
    platform        TEXT NOT NULL,
    before_state    JSONB NOT NULL DEFAULT '{}',
    after_state     JSONB NOT NULL DEFAULT '{}',
    approver        TEXT NOT NULL,
    approval_id     TEXT NOT NULL,
    timestamp       TIMESTAMPTZ NOT NULL DEFAULT now(),
    risk_level      TEXT NOT NULL DEFAULT 'MEDIUM',
    note            TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_governance_campaign ON governance_logs (campaign_id);
CREATE INDEX IF NOT EXISTS idx_governance_timestamp ON governance_logs (timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_governance_action ON governance_logs (action);

-- ------------------------------------------------------------
-- optimization_recs
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS optimization_recs (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id         TEXT NOT NULL,
    title               TEXT NOT NULL,
    campaign_name       TEXT NOT NULL DEFAULT '',
    risk                TEXT NOT NULL DEFAULT 'LOW'
                        CHECK (risk IN ('LOW','MEDIUM','HIGH')),
    estimated_impact    TEXT NOT NULL DEFAULT '',
    reason              TEXT NOT NULL DEFAULT '',
    before_state        TEXT NOT NULL DEFAULT '',
    after_state         TEXT NOT NULL DEFAULT '',
    approver_required   TEXT NOT NULL DEFAULT 'Marketing Manager',
    status              TEXT NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending','approved','rejected','approved d','rejected d')),
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_optimization_campaign ON optimization_recs (campaign_id);
CREATE INDEX IF NOT EXISTS idx_optimization_status ON optimization_recs (status);

-- ------------------------------------------------------------
-- campaign_learnings
-- ------------------------------------------------------------
CREATE TABLE IF NOT EXISTS campaign_learnings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id     UUID NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    title           TEXT NOT NULL,
    body            TEXT NOT NULL DEFAULT '',
    category        TEXT NOT NULL DEFAULT 'general',
    tags            TEXT[] NOT NULL DEFAULT '{}',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_learnings_campaign ON campaign_learnings (campaign_id);

-- ------------------------------------------------------------
-- Auto-update updated_at triggers
-- ------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE
    tbl TEXT;
BEGIN
    FOREACH tbl IN ARRAY ARRAY['campaigns','assets','approval_gates'] LOOP
        EXECUTE format(
            'CREATE TRIGGER IF NOT EXISTS trg_%s_updated_at
             BEFORE UPDATE ON %s
             FOR EACH ROW EXECUTE FUNCTION update_updated_at()',
            tbl, tbl
        );
    END LOOP;
END $$;
