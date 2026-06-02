import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { campaigns, kpis } from "@/lib/mock-data";
import { TrendingUp, TrendingDown, Bot, RefreshCw, Zap } from "lucide-react";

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

function Sparkline({ status }: { status: string }) {
  const color = status === "Healthy" ? "#10b981" : status === "Watch" ? "#f59e0b" : "#ef4444";
  const points = status === "Healthy"
    ? "0,28 10,22 20,25 30,18 40,20 50,14 60,16 70,10 80,12 90,8"
    : status === "Watch"
    ? "0,20 10,22 20,18 30,24 40,22 50,26 60,24 70,28 80,25 90,26"
    : "0,12 10,14 20,18 30,22 40,26 50,28 60,30 70,28 80,30 90,32";
  return (
    <svg width="90" height="36" viewBox="0 0 90 36">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Monitoring() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Live Monitoring"]}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Live Monitoring</h1>
            <p className="text-gray-500 text-sm mt-1">Real-time campaign performance · Auto-refresh every 5 min</p>
          </div>
          <div className="flex gap-2">
            <button className="border border-gray-300 text-gray-600 text-sm px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <RefreshCw size={14} />
              Refresh now
            </button>
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Zap size={14} />
              Optimize all (4)
            </button>
          </div>
        </div>

        {/* KPI Bar */}
        <div className="flex gap-3 overflow-x-auto pb-1">
          {kpis.map((kpi) => (
            <KpiCard key={kpi.label} {...kpi} />
          ))}
        </div>

        {/* Status summary */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4 text-center">
            <div className="text-2xl font-bold text-emerald-700">2</div>
            <div className="text-xs text-emerald-600 mt-1 font-medium uppercase tracking-wider">Healthy</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 text-center">
            <div className="text-2xl font-bold text-amber-700">1</div>
            <div className="text-xs text-amber-600 mt-1 font-medium uppercase tracking-wider">Watch</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-center">
            <div className="text-2xl font-bold text-red-700">1</div>
            <div className="text-xs text-red-600 mt-1 font-medium uppercase tracking-wider">Critical</div>
          </div>
        </div>

        {/* Full campaigns table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-900">Campaign Performance</h2>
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
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Trend</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">AI Rec</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {campaigns.map((c) => (
                  <tr key={c.id} className={`hover:bg-gray-50 transition-colors ${c.status === "Critical" ? "bg-red-50/40" : c.status === "Watch" ? "bg-amber-50/40" : ""}`}>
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
                      <Sparkline status={c.status} />
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant={c.status === "Healthy" ? "healthy" : c.status === "Watch" ? "watch" : "critical"}>
                        {c.status}
                      </Badge>
                    </td>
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

        {/* Alert */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-red-800">Critical Alert — GOOGLE_PMax_ProjectX_AUH</div>
            <p className="text-sm text-red-700 mt-0.5">QCPL AED 718 is 79.5% above target (AED 400). Campaign has been running above threshold for 5 days. AI recommends pausing for restructure.</p>
            <div className="flex gap-2 mt-3">
              <button className="bg-red-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-red-700 font-medium">Pause Campaign</button>
              <button className="border border-red-300 text-red-700 text-xs px-3 py-1.5 rounded-lg hover:bg-red-50">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
