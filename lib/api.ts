const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status}: ${text}`);
  }
  return res.json() as Promise<T>;
}

// ---------------------------------------------------------------------------
// Campaigns
// ---------------------------------------------------------------------------

export interface CampaignCreate {
  product: string;
  category: string;
  target_market: string;
  objective: string;
  budget_total: number;
  budget_days: number;
  platforms: ("Google" | "Meta")[];
  sales_capacity_agents?: number;
  sales_capacity_leads_per_week?: number;
  compliance_category?: string;
}

export async function fetchCampaigns() {
  return request<unknown[]>("/api/campaigns");
}

export async function fetchCampaign(id: string) {
  return request<unknown>(`/api/campaigns/${id}`);
}

export async function createCampaign(data: CampaignCreate) {
  return request<unknown>("/api/campaigns", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateCampaign(id: string, data: Partial<CampaignCreate & { status: string; wizard_step: number }>) {
  return request<unknown>(`/api/campaigns/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function advanceCampaignStep(id: string, step: number) {
  return request<unknown>(`/api/campaigns/${id}/step`, {
    method: "PATCH",
    body: JSON.stringify({ step }),
  });
}

export async function deleteCampaign(id: string) {
  return fetch(`${API_BASE}/api/campaigns/${id}`, { method: "DELETE" });
}

// ---------------------------------------------------------------------------
// Research
// ---------------------------------------------------------------------------

export async function triggerResearch(campaignId: string) {
  return request<{ run_id: string; status: string }>(`/api/research/${campaignId}/run`, {
    method: "POST",
  });
}

export async function fetchResearchStatus(campaignId: string) {
  return request<unknown>(`/api/research/${campaignId}/status`);
}

export async function fetchResearch(campaignId: string) {
  return request<unknown>(`/api/research/${campaignId}/status`);
}

export async function fetchCompetitors(campaignId: string) {
  return request<unknown[]>(`/api/research/${campaignId}/competitors`);
}

export async function updateCompetitor(campaignId: string, competitorId: string, data: { type?: string; hook_type?: string }) {
  return request<unknown>(`/api/research/${campaignId}/competitors/${competitorId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// ---------------------------------------------------------------------------
// Assets
// ---------------------------------------------------------------------------

export async function fetchAssets(campaignId: string) {
  return request<unknown[]>(`/api/assets/${campaignId}`);
}

export async function createAsset(campaignId: string, data: { name: string; format?: string; platform?: string; qty_required?: number; owner?: string }) {
  return request<unknown>(`/api/assets/${campaignId}`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateAsset(campaignId: string, assetId: string, data: Record<string, unknown>) {
  return request<unknown>(`/api/assets/${campaignId}/${assetId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function validateAsset(campaignId: string, assetId: string) {
  return request<unknown>(`/api/assets/${campaignId}/${assetId}/validate`, {
    method: "POST",
  });
}

// ---------------------------------------------------------------------------
// Approvals
// ---------------------------------------------------------------------------

export async function fetchApprovals(campaignId: string) {
  return request<unknown[]>(`/api/approvals/${campaignId}`);
}

export async function submitApprovalAction(
  campaignId: string,
  gateId: string,
  action: "approve" | "reject" | "request_changes",
  note = "",
  approverEmail = "",
) {
  return request<unknown>(`/api/approvals/${campaignId}/${gateId}/action`, {
    method: "POST",
    body: JSON.stringify({ gate_id: gateId, action, note, approver_email: approverEmail }),
  });
}

// ---------------------------------------------------------------------------
// Monitoring
// ---------------------------------------------------------------------------

export async function fetchMonitoring() {
  return request<unknown[]>("/api/monitoring/campaigns");
}

export async function fetchCampaignPerformance(id: string) {
  return request<unknown>(`/api/monitoring/campaigns/${id}`);
}

export async function fetchKPIs() {
  return request<unknown[]>("/api/monitoring/kpis");
}

// ---------------------------------------------------------------------------
// Optimization
// ---------------------------------------------------------------------------

export async function fetchOptimizationRecs() {
  return request<unknown[]>("/api/optimization");
}

export async function generateOptimizationRecs() {
  return request<unknown>("/api/optimization/generate", { method: "POST" });
}

export async function approveOptimizationRec(recId: string, note = "") {
  return request<unknown>(`/api/optimization/${recId}/action`, {
    method: "POST",
    body: JSON.stringify({ action: "approve", note }),
  });
}

export async function rejectOptimizationRec(recId: string, note = "") {
  return request<unknown>(`/api/optimization/${recId}/action`, {
    method: "POST",
    body: JSON.stringify({ action: "reject", note }),
  });
}

// ---------------------------------------------------------------------------
// Governance
// ---------------------------------------------------------------------------

export async function fetchGovernanceLogs(page = 1, pageSize = 20) {
  return request<unknown[]>(`/api/governance?page=${page}&page_size=${pageSize}`);
}

export async function fetchCampaignGovernance(campaignId: string) {
  return request<unknown[]>(`/api/governance/campaign/${campaignId}`);
}

// ---------------------------------------------------------------------------
// Documentation
// ---------------------------------------------------------------------------

export async function fetchDocumentation(campaignId: string) {
  return request<unknown>(`/api/documentation/${campaignId}`);
}

export async function exportDocumentation(campaignId: string) {
  return request<{ format: string; base64: string; filename: string }>(
    `/api/documentation/${campaignId}/export`,
    { method: "POST" },
  );
}
