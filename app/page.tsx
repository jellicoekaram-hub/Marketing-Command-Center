import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { campaigns, kpis } from "@/lib/mock-data";
import { TrendingUp, TrendingDown, Bot } from "lucide-react";

function KpiCard({ label, value, change, positive }: { label: string; value: string; change: string; positive: boolean }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-5 py-4 flex-1 min-w-0">
      <div className="text-xs font-medium text-gray-500 tracking-wider uppercase mb-1">{label}</div>
      <div className="text-xl font-bold text-gray-900">{value}</div>
      <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${positive ? "text-emerald-600" : "text-red-500"}`}>
        {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {change}
      </div>
    </div>
  );
}

function PlatformBadge({ platform }: { platform: "Google" | "Meta" }) {
  return <Badge variant={platform === "Google" ? "google" : "meta"}>{platform}</Badge>;
}

function StatusBadge({ status }: { status: "Healthy" | "Watch" | "Critical" }) {
  const v = status === "Healthy" ? "healthy" : status === "Watch" ? "watch" : "critical";
  return <Badge variant={v as "healthy" | "watch" | "critical"}>{status}</Badge>;
}

export default function Dashboard() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Dashboard"]}>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Today&apos;s Attention</h1>
          <p className="text-gray-500 text-sm mt-1">Monday, 2 June 2026 · 4 campaigns active</p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Active Campaigns</h2>
              <p className="text-xs text-gray-500 mt-0.5">Live performance · Updated 2 min ago</p>
            </div>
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
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">CPL</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Q.CPL</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">AI Rec</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {campaigns.map((c) => (
                  <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-700 font-medium">{c.name}</span>
                    </td>
                    <td className="px-4 py-4"><PlatformBadge platform={c.platform} /></td>
                    <td className="px-4 py-4 text-right font-medium text-gray-900">{c.spend}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.cpl}</td>
                    <td className="px-4 py-4 text-right text-gray-700">{c.qcpl}</td>
                    <td className="px-4 py-4"><StatusBadge status={c.status} /></td>
                    <td className="px-4 py-4">
                      {c.aiRec !== "—" ? (
                        <span className="text-blue-600 text-xs font-medium flex items-center gap-1">
                          <Bot size={12} />{c.aiRec}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Budget Pacing</div>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-2xl font-bold text-gray-900">94%</span>
              <span className="text-sm text-gray-500 mb-0.5">of monthly budget</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "94%" }} />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>AED 64.2K spent</span>
              <span>AED 100K total</span>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Lead Funnel</div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-600">Total Leads</span><span className="font-semibold text-gray-900">412</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-600">Qualified</span><span className="font-semibold text-emerald-600">186</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-600">Qual. Rate</span><span className="font-semibold text-gray-900">45.1%</span></div>
              <div className="flex justify-between text-sm"><span className="text-gray-600">Sales Capacity</span><span className="font-semibold text-gray-900">80/wk</span></div>
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Approval Queue</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between"><span className="text-sm text-gray-600">Creative Direction</span><Badge variant="watch">Pending</Badge></div>
              <div className="flex items-center justify-between"><span className="text-sm text-gray-600">Asset Review</span><Badge variant="secondary">Locked</Badge></div>
              <div className="flex items-center justify-between"><span className="text-sm text-gray-600">Optimization Recs</span><Badge variant="google">3 pending</Badge></div>
              <div className="flex items-center justify-between"><span className="text-sm text-gray-600">Launch Gate</span><Badge variant="secondary">Locked</Badge></div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
