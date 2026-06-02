import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { campaigns } from "@/lib/mock-data";
import Link from "next/link";
import { Plus, TrendingUp, TrendingDown, Bot, ArrowRight } from "lucide-react";

const allCampaigns = [
  ...campaigns,
  {
    id: "5",
    name: "META_LeadGen_ProjectY_DXB",
    platform: "Meta" as const,
    spend: "AED 0",
    spendRaw: 0,
    cpl: "—",
    cplRaw: 0,
    qcpl: "—",
    qcplRaw: 0,
    status: "Healthy" as const,
    aiRec: "—",
    leads: 0,
    qualified: 0,
    campaignStatus: "Draft" as const,
  },
];

const enhancedCampaigns = campaigns.map((c) => ({ ...c, campaignStatus: "Live" as const }));

export default function Campaigns() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Campaigns"]}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
            <p className="text-gray-500 text-sm mt-1">4 active · 1 draft · Project X</p>
          </div>
          <Link
            href="/campaigns/new"
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={14} />
            New Campaign
          </Link>
        </div>

        {/* Active campaigns */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-base font-semibold text-gray-900">Active — Project X · May 2026</h2>
            <div className="flex items-center gap-2 text-xs text-blue-600 font-medium bg-blue-50 px-3 py-1.5 rounded-lg">
              <Bot size={14} />
              4 AI recommendations pending
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Campaign</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Spend</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Leads</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Qual.</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">CPL</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Q.CPL</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">AI Rec</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {enhancedCampaigns.map((c) => (
                  <tr
                    key={c.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      c.status === "Critical" ? "bg-red-50/40" : c.status === "Watch" ? "bg-amber-50/30" : ""
                    }`}
                  >
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-700 font-medium">{c.name}</span>
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={c.platform === "Google" ? "google" : "meta"}>{c.platform}</Badge>
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-gray-900">{c.spend}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.leads}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.qualified}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.cpl}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.qcpl}</td>
                    <td className="px-4 py-4">
                      <Badge
                        variant={
                          c.status === "Healthy" ? "healthy" : c.status === "Watch" ? "watch" : "critical"
                        }
                      >
                        {c.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">
                      {c.aiRec !== "—" ? (
                        <span className="text-blue-600 text-xs font-medium flex items-center gap-1">
                          <Bot size={12} />
                          {c.aiRec}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <Link href="/monitoring" className="text-gray-400 hover:text-blue-600 transition-colors">
                        <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Draft / upcoming */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-900">Drafts</h2>
          </div>
          <div className="px-6 py-5 flex items-center justify-between">
            <div>
              <div className="font-mono text-xs text-gray-700 font-medium mb-1">META_LeadGen_ProjectY_DXB</div>
              <div className="text-xs text-gray-500">Step 2 / 9 · Research in progress · Last edited 1 hour ago</div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary">Draft</Badge>
              <Link href="/campaigns/new" className="text-blue-600 text-xs font-medium hover:underline flex items-center gap-1">
                Continue <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Spend", value: "AED 64.2K", change: "+12%", up: true },
            { label: "Total Leads", value: "412", change: "+8%", up: true },
            { label: "Avg CPL", value: "AED 193", change: "-9%", up: true },
            { label: "Qual. Rate", value: "45.1%", change: "+5pts", up: true },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 rounded-xl px-5 py-4">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{s.label}</div>
              <div className="text-xl font-bold text-gray-900">{s.value}</div>
              <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${s.up ? "text-emerald-600" : "text-red-500"}`}>
                {s.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {s.change}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
