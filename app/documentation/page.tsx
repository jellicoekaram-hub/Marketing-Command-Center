import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Download, CheckCircle, XCircle, Users, ArrowRight } from "lucide-react";

const perfTable = [
  { metric: "Total Spend", value: "AED 64,200", target: "AED 100,000", status: "On track" },
  { metric: "Total Leads", value: "412", target: "500", status: "On track" },
  { metric: "Qualified Leads", value: "186", target: "150", status: "Exceeded" },
  { metric: "CPL", value: "AED 156", target: "AED 200", status: "Exceeded" },
  { metric: "Qual. CPL", value: "AED 345", target: "AED 400", status: "Exceeded" },
  { metric: "Budget Pacing", value: "94%", target: "100%", status: "On track" },
];

export default function Documentation() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Documentation"]}>
      <div className="p-6 max-w-4xl space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Campaign Learning Report</h1>
            <p className="text-gray-500 text-sm mt-1">Project X · Waterfront Apartments · May 2026 · 30-day cycle</p>
          </div>
          <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Download size={14} />
            Export Report
          </button>
        </div>

        {/* Campaign Summary */}
        <div className="bg-gradient-to-br from-[#0f1623] to-[#1a2540] rounded-xl p-6 text-white">
          <div className="grid grid-cols-4 gap-6">
            <div>
              <div className="text-white/50 text-xs uppercase tracking-wider mb-1">Campaign</div>
              <div className="text-sm font-semibold">Project X · May 2026</div>
            </div>
            <div>
              <div className="text-white/50 text-xs uppercase tracking-wider mb-1">Platforms</div>
              <div className="flex gap-1.5">
                <Badge variant="google">Google</Badge>
                <Badge variant="meta">Meta</Badge>
              </div>
            </div>
            <div>
              <div className="text-white/50 text-xs uppercase tracking-wider mb-1">Period</div>
              <div className="text-sm font-semibold">May 1 – May 30, 2026</div>
            </div>
            <div>
              <div className="text-white/50 text-xs uppercase tracking-wider mb-1">Overall Rating</div>
              <div className="text-emerald-400 font-bold text-lg">A — Strong</div>
            </div>
          </div>
        </div>

        {/* Performance Table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-base font-semibold text-gray-900">Performance Summary</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Metric</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actual</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {perfTable.map((row) => (
                <tr key={row.metric} className="hover:bg-gray-50">
                  <td className="px-6 py-3.5 font-medium text-gray-800">{row.metric}</td>
                  <td className="px-4 py-3.5 text-right font-semibold text-gray-900">{row.value}</td>
                  <td className="px-4 py-3.5 text-right text-gray-500">{row.target}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant={row.status === "Exceeded" ? "healthy" : "secondary"}>
                      {row.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* What worked */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-500" />
              What Worked
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Meta Advantage+ CBO outperformed manual bidding by 31%",
                "Investment-clarity hook drove 22% higher CTR than payment plan",
                "Abu Dhabi geo outperformed Dubai by 40% on qual. rate",
                "Lead form with income qualifier reduced unqualified leads",
                "Retargeting campaign had lowest CPL (AED 142)",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* What didn't */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <XCircle size={16} className="text-red-400" />
              What Didn&apos;t Work
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Google PMax generated high volume but low qualification rate",
                "Broad match keywords attracted rental-intent searches",
                "Dubai campaigns had 2x CPL vs Abu Dhabi",
                "Urgency-based hooks underperformed vs investment-angle",
                "Display ads failed to generate any qualified leads",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 flex-shrink-0">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Audience Insights */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users size={16} className="text-blue-500" />
            Audience Insights
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Top converting age", value: "35–44", sub: "Investors · Abu Dhabi" },
              { label: "Best performing device", value: "Mobile 68%", sub: "Instagram Story placements" },
              { label: "Peak engagement time", value: "7–9 PM", sub: "UAE timezone" },
              { label: "Top interest segment", value: "Real estate investing", sub: "2.3x qual. rate vs average" },
              { label: "Lowest CPL language", value: "English", sub: "Arabic 1.4x higher CPL" },
              { label: "Audience saturation", value: "AUH: 12%", sub: "DXB: 28% — near saturated" },
            ].map((ins, i) => (
              <div key={i} className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">{ins.label}</div>
                <div className="text-sm font-bold text-gray-900">{ins.value}</div>
                <div className="text-xs text-gray-500 mt-0.5">{ins.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-blue-900 mb-4 flex items-center gap-2">
            <ArrowRight size={16} className="text-blue-500" />
            For Next Campaign
          </h3>
          <div className="space-y-2">
            {[
              { rec: "Double down on Abu Dhabi · investment-clarity angle · Meta Advantage+", priority: "HIGH" },
              { rec: "Replace PMax with Search + Display split — separate budgets, separate conversion goals", priority: "HIGH" },
              { rec: "Test Arabic creative for Abu Dhabi investors — separate ad set", priority: "MEDIUM" },
              { rec: "Add income qualifier to Meta lead form to improve lead quality", priority: "MEDIUM" },
              { rec: "Increase retargeting budget — lowest CPL channel", priority: "LOW" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-white rounded-lg px-4 py-3 border border-blue-100">
                <span className={`text-xs font-bold px-1.5 py-0.5 rounded flex-shrink-0 mt-0.5 ${
                  item.priority === "HIGH" ? "bg-red-100 text-red-700" :
                  item.priority === "MEDIUM" ? "bg-amber-100 text-amber-700" :
                  "bg-gray-100 text-gray-500"
                }`}>{item.priority}</span>
                <span className="text-sm text-gray-700">{item.rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
