import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { competitors } from "@/lib/mock-data";
import { Bot, ExternalLink } from "lucide-react";

const hookColors: Record<string, string> = {
  "Payment plan": "bg-purple-100 text-purple-700",
  "Urgency": "bg-amber-100 text-amber-700",
  "Luxury": "bg-rose-100 text-rose-700",
  "Lifestyle": "bg-teal-100 text-teal-700",
};

export default function Research() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Research Center"]}>
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Competitor Intelligence</h1>
            <p className="text-gray-500 text-sm mt-1">Project X · Waterfront Apartments · UAE market</p>
          </div>
          <div className="flex gap-2">
            <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Sort by similarity</option>
              <option>Sort by platform</option>
              <option>Sort by hook type</option>
            </select>
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
              <Bot size={14} />
              Refresh scan
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-gray-200">
          <button className="px-4 py-2.5 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
            Direct <span className="ml-1.5 bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full">12</span>
          </button>
          <button className="px-4 py-2.5 text-sm font-medium text-gray-500 hover:text-gray-700">
            Indirect <span className="ml-1.5 bg-gray-100 text-gray-600 text-xs px-1.5 py-0.5 rounded-full">28</span>
          </button>
        </div>

        {/* Competitor cards */}
        <div className="space-y-4">
          {competitors.map((c) => (
            <div key={c.id} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900 text-sm">{c.name}</h3>
                    <Badge variant={c.type === "Direct" ? "critical" : "secondary"}>
                      {c.type}
                    </Badge>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${hookColors[c.hookType]}`}>
                      {c.hookType}
                    </span>
                  </div>
                  <blockquote className="text-sm text-gray-600 italic border-l-2 border-gray-200 pl-3 mb-3">
                    &ldquo;{c.adCopy}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1">
                      {c.platforms.map((p) => (
                        <Badge key={p} variant={p === "Google" ? "google" : "meta"}>{p}</Badge>
                      ))}
                    </div>
                    <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
                      <ExternalLink size={11} />
                      View ad
                    </button>
                  </div>
                </div>
                <div className="flex-shrink-0 w-36">
                  <div className="text-xs text-gray-500 mb-1.5 text-right">Similarity</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${c.similarity >= 90 ? "bg-red-400" : c.similarity >= 80 ? "bg-amber-400" : "bg-blue-400"}`}
                        style={{ width: `${c.similarity}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-gray-900 w-8 text-right">{c.similarity}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Insight */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-white" />
            </div>
            <div>
              <div className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">AI Market Insight</div>
              <p className="text-sm text-blue-900 font-medium">
                Most direct competitors use payment-plan + urgency hooks. None lead with investment clarity or ROI narrative.{" "}
                <span className="underline decoration-dotted">Gap available</span>: position Project X as the intelligent investment choice — transparent returns, strong developer track record, handover certainty.
              </p>
              <div className="flex gap-2 mt-3">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-medium">Recommended angle: Investment clarity</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-medium">Secondary: Payment plan transparency</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
