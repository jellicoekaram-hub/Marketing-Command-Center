"use client";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  Check,
  Bot,
  TrendingUp,
  FileText,
  Upload,
  Settings,
  CheckSquare,
  Rocket,
} from "lucide-react";

const steps = [
  { label: "Product Input", icon: FileText },
  { label: "Research", icon: Bot },
  { label: "Competitor Review", icon: TrendingUp },
  { label: "Strategy", icon: Settings },
  { label: "Creative Direction", icon: FileText },
  { label: "Asset Requirements", icon: FileText },
  { label: "Asset Upload", icon: Upload },
  { label: "Campaign Build", icon: Settings },
  { label: "Approval & Launch", icon: Rocket },
];

const platformMix = [
  { name: "Google Search", pct: 40, amount: "AED 40,000", desc: "High-intent investors", color: "bg-blue-500" },
  { name: "Meta Lead Gen", pct: 35, amount: "AED 35,000", desc: "Lifestyle buyers", color: "bg-indigo-500" },
  { name: "Meta Retargeting", pct: 15, amount: "AED 15,000", desc: "Landing page visitors", color: "bg-purple-500" },
  { name: "Google Demand Gen", pct: 10, amount: "AED 10,000", desc: "Awareness layer", color: "bg-sky-400" },
];

const audiences = [
  {
    label: "High Intent Investors",
    type: "High intent",
    typeColor: "bg-red-100 text-red-700",
    desc: "UAE · EN/AR · Off-plan investment intent · Google Search + Meta Retargeting",
    risk: "Low",
    riskColor: "text-emerald-600",
  },
  {
    label: "Lifestyle Buyers",
    type: "Mid funnel",
    typeColor: "bg-amber-100 text-amber-700",
    desc: "UAE + GCC · Waterfront / family interest · Meta Lead Gen primary",
    risk: "Low",
    riskColor: "text-emerald-600",
  },
  {
    label: "Retargeting Pool",
    type: "Retargeting",
    typeColor: "bg-blue-100 text-blue-700",
    desc: "Last 30 days · Meta + Google Demand Gen · advisory hook",
    risk: "Low",
    riskColor: "text-emerald-600",
  },
];

const assetRequirements = [
  { type: "Static Feed", format: "1:1", qty: 3, platform: "Meta" },
  { type: "Story / Reel", format: "9:16", qty: 3, platform: "Meta" },
  { type: "Carousel", format: "1:1 · 5 cards", qty: 1, platform: "Meta" },
  { type: "Lead Form Cover", format: "1:1", qty: 2, platform: "Meta" },
  { type: "Retargeting", format: "1:1 · 9:16", qty: 3, platform: "Meta" },
  { type: "Search Headlines", format: "Text · 30 char", qty: 15, platform: "Google" },
  { type: "Search Descriptions", format: "Text · 90 char", qty: 4, platform: "Google" },
  { type: "Display Banners", format: "Multi-size", qty: 6, platform: "Google" },
  { type: "YouTube Video", format: "16:9 · 9:16", qty: 2, platform: "Google" },
  { type: "PMax Assets", format: "Sq / Land / Port", qty: 5, platform: "Google" },
];

export default function NewCampaign() {
  const [currentStep, setCurrentStep] = useState(0);

  const goNext = () => setCurrentStep((s) => Math.min(steps.length - 1, s + 1));
  const goBack = () => setCurrentStep((s) => Math.max(0, s - 1));

  return (
    <AppLayout breadcrumbs={["Campaigns", "New Campaign"]}>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-start gap-0">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center min-w-0">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors flex-shrink-0 ${
                      i < currentStep
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : i === currentStep
                        ? "bg-blue-600 border-blue-600 text-white"
                        : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {i < currentStep ? <Check size={14} /> : i + 1}
                  </div>
                  <span
                    className={`mt-1.5 text-xs text-center leading-tight px-0.5 ${
                      i === currentStep ? "text-blue-600 font-medium" : "text-gray-400"
                    }`}
                    style={{ fontSize: "10px" }}
                  >
                    {step.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-1 mt-[-14px] ${
                      i < currentStep ? "bg-emerald-500" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Step 1: Product Input ── */}
        {currentStep === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900">Step 1 — Tell us what you&apos;re promoting</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Product *" defaultValue="Project X · Waterfront apartments" />
              <Field label="Category *" defaultValue="Off-plan residential" />
              <Field label="Target market *" defaultValue="UAE — Abu Dhabi, Dubai" />
              <Field label="Objective *" defaultValue="Lead generation · Qualified leads" />
              <Field label="Budget *" defaultValue="AED 100,000 · 30 days" />
              <Field label="Sales capacity" defaultValue="8 agents · 80 leads/wk" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Platforms</label>
              <div className="flex gap-3">
                {["Meta", "Google", "TikTok", "LinkedIn"].map((p) => (
                  <label
                    key={p}
                    className={`flex items-center gap-2 border rounded-lg px-4 py-2.5 cursor-pointer transition-colors ${
                      ["Meta", "Google"].includes(p)
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 text-gray-500"
                    }`}
                  >
                    <input
                      type="checkbox"
                      defaultChecked={["Meta", "Google"].includes(p)}
                      className="w-4 h-4 accent-blue-600"
                    />
                    <span className="text-sm font-medium">{p}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Compliance / Special Category</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>No special category</option>
                <option>Financial products</option>
                <option>Real estate (regulated)</option>
              </select>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-xs font-semibold text-blue-700 mb-1 uppercase tracking-wider flex items-center gap-1.5">
                <Bot size={12} /> AI Pre-check
              </div>
              <p className="text-sm text-blue-700">
                AED 100K over 30 days = AED 3,333/day. At target CPL AED 200 → 500 leads needed. Sales capacity of
                80/wk = 343/month — qualification rate must be ≥45%. Recommended strategy: lead gen with income + intent
                qualifier on lead form.
              </p>
            </div>
          </div>
        )}

        {/* ── Step 2: Research ── */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 2 — Market Research</h2>
              <p className="text-sm text-gray-500 mb-4">
                AI is pulling live data from Google Ads Transparency Center, Meta Ad Library, competitor landing pages,
                and your internal CRM. This takes 2–3 minutes on first run.
              </p>
              <div className="space-y-3">
                {[
                  { label: "Google Ads Transparency Center", status: "complete", detail: "42 ads scraped · 12 direct competitors" },
                  { label: "Meta Ad Library", status: "complete", detail: "89 ads pulled · UAE region" },
                  { label: "Competitor landing pages", status: "complete", detail: "8 pages scraped · offers extracted" },
                  { label: "SERP analysis (UAE)", status: "complete", detail: "Top 20 keywords · avg CPC AED 18.4" },
                  { label: "Internal CRM history", status: "complete", detail: "3 past campaigns · 1,240 leads reviewed" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                    <div>
                      <div className="text-sm font-medium text-gray-800">{item.label}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{item.detail}</div>
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Check size={11} /> Complete
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex items-start gap-3">
              <Bot size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-blue-800 mb-1">Research Summary</div>
                <p className="text-sm text-blue-700">
                  Market is heavily saturated with payment-plan and urgency hooks. 40 active competitors detected. Top
                  spenders: Aldar, Emaar, Damac. Key gap: no competitor leads with investment transparency or ROI
                  narrative. Recommended differentiation angle identified.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 3: Competitor Review ── */}
        {currentStep === 2 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Step 3 — Competitor Classification</h2>
            <p className="text-sm text-gray-500">Review AI-classified competitors. Confirm direct vs indirect, and approve the market gap analysis before proceeding to strategy.</p>
            {[
              { name: "Aldar Properties - Saadiyat Grove", type: "Direct", hook: "Payment plan", sim: 92 },
              { name: "Emaar - Creek Harbour", type: "Direct", hook: "Urgency", sim: 86 },
              { name: "Damac - Lagoons", type: "Direct", hook: "Luxury", sim: 78 },
              { name: "Sobha Realty - Hartland", type: "Indirect", hook: "Lifestyle", sim: 72 },
            ].map((c) => (
              <div key={c.name} className="flex items-center gap-4 border border-gray-100 rounded-lg px-4 py-3">
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-800">{c.name}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={c.type === "Direct" ? "critical" : "secondary"}>{c.type}</Badge>
                    <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">{c.hook}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-32">
                  <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-blue-400" style={{ width: `${c.sim}%` }} />
                  </div>
                  <span className="text-xs font-bold text-gray-700">{c.sim}%</span>
                </div>
                <select className="border border-gray-200 rounded-lg text-xs px-2 py-1.5 text-gray-600">
                  <option>{c.type}</option>
                  <option>{c.type === "Direct" ? "Indirect" : "Direct"}</option>
                </select>
              </div>
            ))}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
              <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Bot size={12} /> Market Gap
              </div>
              <p className="text-sm text-blue-800 font-medium">
                None of the 12 direct competitors lead with investment clarity or ROI narrative. This gap is confirmed
                and available. Proceeding to strategy with &ldquo;intelligent investment&rdquo; positioning.
              </p>
            </div>
          </div>
        )}

        {/* ── Step 4: Strategy ── */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-5">Step 4 — Recommended Strategy</h2>
              <div className="mb-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Platform Mix — AED 100,000 · 30 days</div>
                <div className="space-y-3">
                  {platformMix.map((p) => (
                    <div key={p.name} className="flex items-center gap-4">
                      <div className="w-36 text-sm text-gray-700 font-medium">{p.name}</div>
                      <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                        <div className={`h-2.5 rounded-full ${p.color}`} style={{ width: `${p.pct}%` }} />
                      </div>
                      <div className="w-8 text-xs font-bold text-gray-700">{p.pct}%</div>
                      <div className="w-28 text-xs font-semibold text-gray-900 text-right">{p.amount}</div>
                      <div className="w-40 text-xs text-gray-500">{p.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Target Audiences</div>
                <div className="space-y-3">
                  {audiences.map((a) => (
                    <div key={a.label} className="border border-gray-100 rounded-lg px-4 py-3 flex items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-semibold text-gray-800">{a.label}</span>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${a.typeColor}`}>{a.type}</span>
                        </div>
                        <div className="text-xs text-gray-500">{a.desc}</div>
                      </div>
                      <div className={`text-xs font-semibold ${a.riskColor} flex items-center gap-1`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                        Risk: {a.risk}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Primary KPI</div>
                <div className="text-xl font-bold text-gray-900">Qualified CPL</div>
                <div className="text-sm text-gray-500 mt-1">Target: AED 400</div>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Secondary KPI</div>
                <div className="text-xl font-bold text-gray-900">Lead → Viewing Rate</div>
                <div className="text-sm text-gray-500 mt-1">Target: ≥ 20%</div>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 5: Creative Direction ── */}
        {currentStep === 4 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900">Step 5 — Creative Direction</h2>
            <div className="bg-gradient-to-br from-[#0f1623] to-[#1a2540] rounded-xl p-5 text-white">
              <div className="text-xs text-white/50 uppercase tracking-wider mb-2">Central Idea</div>
              <p className="text-xl font-bold">&ldquo;Smart lifestyle investment, not another property offer.&rdquo;</p>
              <p className="text-white/60 text-sm mt-2">Reframe from &apos;buy now&apos; to &apos;invest wisely&apos;. Appeal to analytical, aspirational buyers.</p>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Primary Hook Lines</div>
              <div className="space-y-2">
                {[
                  "Before you invest, understand the location.",
                  "Not every property is an investment. This one needs a closer look.",
                  "Waterfront living, with a clear investment case.",
                  "A better way to evaluate your next property.",
                ].map((h, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm text-gray-800 font-medium">
                    &ldquo;{h}&rdquo;
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-2">✓ DO</div>
                <div className="text-sm text-gray-700 space-y-1">
                  {["Premium · clean · spacious · trustworthy", "Golden hour photography", "Wide aerial waterfront shots", "Advisory verbs only"].map((d, i) => <div key={i}>• {d}</div>)}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2">✕ AVOID</div>
                <div className="text-sm text-gray-700 space-y-1">
                  {["Crowded posters · too many logos", "Stock urgency / countdown timers", "Unverified ROI claims", "Multiple CTAs on one ad"].map((d, i) => <div key={i}>• {d}</div>)}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── Step 6: Asset Requirements ── */}
        {currentStep === 5 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-5">Step 6 — Asset Requirements</h2>
            <p className="text-sm text-gray-500 mb-4">
              {assetRequirements.reduce((a, r) => a + r.qty, 0)} assets required across Meta and Google. These specs are auto-generated from your strategy. Share with your creative team.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {["Meta", "Google"].map((platform) => (
                <div key={platform}>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant={platform === "Google" ? "google" : "meta"}>{platform}</Badge>
                    <span className="text-xs text-gray-500">
                      {assetRequirements.filter((r) => r.platform === platform).reduce((a, r) => a + r.qty, 0)} assets
                    </span>
                  </div>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 border border-gray-100 rounded">
                        <th className="text-left px-3 py-2 text-xs text-gray-500 font-medium">Asset type</th>
                        <th className="text-left px-3 py-2 text-xs text-gray-500 font-medium">Format</th>
                        <th className="text-center px-3 py-2 text-xs text-gray-500 font-medium">Qty</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {assetRequirements
                        .filter((r) => r.platform === platform)
                        .map((r) => (
                          <tr key={r.type}>
                            <td className="px-3 py-2 text-gray-800">{r.type}</td>
                            <td className="px-3 py-2 text-gray-500 text-xs">{r.format}</td>
                            <td className="px-3 py-2 text-center font-semibold text-gray-900">{r.qty}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
            <div className="mt-5 flex gap-2">
              <button className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">
                Download Brief PDF
              </button>
              <button className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">
                Send to Creative Team
              </button>
            </div>
          </div>
        )}

        {/* ── Step 7: Asset Upload ── */}
        {currentStep === 6 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Step 7 — Asset Upload</h2>
            <p className="text-sm text-gray-500">Upload completed creatives. Each asset is auto-validated across three layers: technical specs, strategic alignment, and compliance.</p>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload size={24} className="text-gray-400 mx-auto mb-2" />
              <div className="text-sm font-medium text-gray-600">Drop files here or click to upload</div>
              <div className="text-xs text-gray-400 mt-1">MP4, MOV, JPG, PNG, PDF — max 200MB per file</div>
            </div>
            <div className="space-y-2">
              {[
                { name: "Static Feed v2 · 1:1", owner: "Sarah K.", tech: true, strategic: "warn", comp: true },
                { name: "Reel 9:16 - Waterfront", owner: "Marc D.", tech: true, strategic: true, comp: true },
                { name: "Search Headlines (15)", owner: "Copy team", tech: true, strategic: true, comp: true },
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-3 border border-gray-100 rounded-lg px-4 py-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800">{a.name}</div>
                    <div className="text-xs text-gray-500">{a.owner}</div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className={`flex items-center gap-1 ${a.tech ? "text-emerald-600" : "text-red-500"}`}>
                      {a.tech ? <Check size={11} /> : "✕"} Technical
                    </span>
                    <span className={`flex items-center gap-1 ${a.strategic === true ? "text-emerald-600" : a.strategic === "warn" ? "text-amber-500" : "text-red-500"}`}>
                      {a.strategic === true ? <Check size={11} /> : "▲"} Strategic
                    </span>
                    <span className={`flex items-center gap-1 ${a.comp ? "text-emerald-600" : "text-red-500"}`}>
                      {a.comp ? <Check size={11} /> : "✕"} Compliance
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Step 8: Campaign Build ── */}
        {currentStep === 7 && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 8 — Campaign Structure</h2>
              <p className="text-sm text-gray-500 mb-4">Strategy and approved assets compile into a real campaign structure. Review before sending for approval.</p>

              <div className="space-y-4">
                {/* Google */}
                <div className="border border-blue-200 rounded-xl overflow-hidden">
                  <div className="bg-blue-50 px-4 py-3 flex items-center gap-2">
                    <Badge variant="google">Google</Badge>
                    <span className="text-sm font-semibold text-gray-800">GOOGLE_Search_ProjectX_AUH_Investors_May26_V1</span>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-gray-500">Type</span> · <span className="font-medium text-gray-800">Search</span></div>
                    <div><span className="text-gray-500">Budget</span> · <span className="font-medium text-gray-800">AED 1,333/day · Max Conversions</span></div>
                    <div><span className="text-gray-500">Conversion</span> · <span className="font-medium text-gray-800">Qualified Lead (enhanced)</span></div>
                    <div><span className="text-gray-500">Keywords</span> · <span className="font-medium text-gray-800">24 (exact + phrase) · 87 negatives</span></div>
                    <div><span className="text-gray-500">Headlines</span> · <span className="font-medium text-gray-800">15 RSA headlines · 4 descriptions</span></div>
                    <div><span className="text-gray-500">Geo</span> · <span className="font-medium text-gray-800">UAE</span></div>
                  </div>
                </div>

                {/* Meta */}
                <div className="border border-indigo-200 rounded-xl overflow-hidden">
                  <div className="bg-indigo-50 px-4 py-3 flex items-center gap-2">
                    <Badge variant="meta">Meta</Badge>
                    <span className="text-sm font-semibold text-gray-800">META_LeadGen_ProjectX_AUH_Investors_May26_V1</span>
                  </div>
                  <div className="px-4 py-3 grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-gray-500">Objective</span> · <span className="font-medium text-gray-800">Leads · Advantage+ CBO</span></div>
                    <div><span className="text-gray-500">Special category</span> · <span className="font-medium text-gray-800">None</span></div>
                    <div><span className="text-gray-500">Placements</span> · <span className="font-medium text-gray-800">FB + IG, manual</span></div>
                    <div><span className="text-gray-500">Lead form</span> · <span className="font-medium text-gray-800">Instant · 5 questions</span></div>
                    <div><span className="text-gray-500">Ads</span> · <span className="font-medium text-gray-800">3 static + 2 reels + 1 carousel</span></div>
                    <div><span className="text-gray-500">Optimization</span> · <span className="font-medium text-gray-800">Conversion lead</span></div>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-700">
                <strong>Note:</strong> All campaigns will be created in PAUSED state. They go live only after Gate 04 approval from Senior + Finance.
              </div>
            </div>
          </div>
        )}

        {/* ── Step 9: Approval & Launch ── */}
        {currentStep === 8 && (
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Step 9 — Approval & Launch</h2>
              <p className="text-sm text-gray-500 mb-5">
                Submit this campaign through the four approval gates. Each gate captures: approver · timestamp · evidence · risk rating.
              </p>
              <div className="space-y-3">
                {[
                  { gate: "01", title: "Strategy", approver: "Marketing Manager", risk: "LOW", status: "ready" },
                  { gate: "02", title: "Creative Direction", approver: "Brand + Mkt Mgr", risk: "MEDIUM", status: "locked" },
                  { gate: "03", title: "Assets", approver: "Compliance + Brand", risk: "MEDIUM", status: "locked" },
                  { gate: "04", title: "Launch", approver: "Senior + Finance", risk: "HIGH", status: "locked" },
                ].map((g) => (
                  <div key={g.gate} className={`flex items-center gap-4 rounded-lg px-5 py-4 border ${g.status === "ready" ? "border-blue-200 bg-blue-50" : "border-gray-200 bg-gray-50"}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${g.status === "ready" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-400"}`}>
                      {g.gate}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-800">{g.title}</div>
                      <div className="text-xs text-gray-500">{g.approver}</div>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${g.risk === "LOW" ? "bg-emerald-100 text-emerald-700" : g.risk === "MEDIUM" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>
                      {g.risk}
                    </span>
                    {g.status === "locked" && <span className="text-xs text-gray-400">Locked</span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 text-white text-sm px-5 py-3 rounded-xl hover:bg-blue-700 font-semibold flex items-center justify-center gap-2">
                <CheckSquare size={16} />
                Submit for Strategy Approval
              </button>
            </div>
            <p className="text-xs text-gray-400 text-center">
              Submitting will notify Sarah Al Mansouri (Marketing Manager) for Gate 01 review.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={goBack} disabled={currentStep === 0}>
            ← Back
          </Button>
          <div className="flex gap-3">
            <Button variant="outline">Save Draft</Button>
            {currentStep < steps.length - 1 && (
              <Button onClick={goNext}>Continue →</Button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function Field({
  label,
  defaultValue,
}: {
  label: string;
  defaultValue: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input
        type="text"
        defaultValue={defaultValue}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
