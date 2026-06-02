"use client";
import { AppLayout } from "@/components/AppLayout";
import { optimizationRecs } from "@/lib/mock-data";
import { Bot, Check, X, AlertTriangle, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

type RecStatus = "pending" | "approved" | "rejected";

export default function Optimization() {
  const [statuses, setStatuses] = useState<Record<string, RecStatus>>({ "1": "pending", "2": "pending", "3": "pending" });
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const approve = (id: string) => setStatuses((s) => ({ ...s, [id]: "approved" }));
  const reject = (id: string) => setStatuses((s) => ({ ...s, [id]: "rejected" }));
  const toggle = (id: string) => setExpanded((e) => ({ ...e, [id]: !e[id] }));

  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Optimization"]}>
      <div className="p-6 space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Optimization Queue</h1>
            <p className="text-gray-500 text-sm mt-1">AI recommendations awaiting approval · {optimizationRecs.length} pending</p>
          </div>
          <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Bot size={14} />
            Re-analyze all
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gray-900">{Object.values(statuses).filter(s => s === "pending").length}</div>
            <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Pending Review</div>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-700">{Object.values(statuses).filter(s => s === "approved").length}</div>
            <div className="text-xs text-emerald-600 mt-1 uppercase tracking-wider">Approved</div>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-red-700">{Object.values(statuses).filter(s => s === "rejected").length}</div>
            <div className="text-xs text-red-600 mt-1 uppercase tracking-wider">Rejected</div>
          </div>
        </div>

        {/* Rec cards */}
        <div className="space-y-4">
          {optimizationRecs.map((rec) => {
            const status = statuses[rec.id];
            const isExpanded = expanded[rec.id];
            return (
              <div key={rec.id} className={`bg-white border rounded-xl overflow-hidden transition-all ${
                status === "approved" ? "border-emerald-300" :
                status === "rejected" ? "border-red-200 opacity-60" :
                rec.risk === "HIGH" ? "border-red-200" : "border-gray-200"
              }`}>
                <div className="px-6 py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        rec.risk === "HIGH" ? "bg-red-100" : "bg-blue-100"
                      }`}>
                        {rec.risk === "HIGH"
                          ? <AlertTriangle size={16} className="text-red-600" />
                          : <Bot size={16} className="text-blue-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 text-sm">{rec.title}</h3>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            rec.risk === "HIGH" ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                          }`}>
                            {rec.risk} RISK
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mb-2">
                          Campaign: <span className="font-mono text-gray-700">{rec.campaign}</span>
                          {rec.risk === "HIGH" && (
                            <span className="ml-2 text-red-600 font-medium">— Senior approval required</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-emerald-700 font-medium">
                          <TrendingDown size={12} />
                          Est. impact: {rec.estimatedImpact}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {status === "pending" && (
                        <>
                          <button
                            onClick={() => approve(rec.id)}
                            className="bg-emerald-600 text-white text-xs px-3 py-2 rounded-lg hover:bg-emerald-700 flex items-center gap-1.5 font-medium"
                          >
                            <Check size={12} /> Approve
                          </button>
                          <button
                            onClick={() => reject(rec.id)}
                            className="border border-red-300 text-red-600 text-xs px-3 py-2 rounded-lg hover:bg-red-50 flex items-center gap-1.5 font-medium"
                          >
                            <X size={12} /> Reject
                          </button>
                        </>
                      )}
                      {status === "approved" && (
                        <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5">
                          <Check size={12} /> Approved
                        </span>
                      )}
                      {status === "rejected" && (
                        <span className="bg-red-100 text-red-700 text-xs font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5">
                          <X size={12} /> Rejected
                        </span>
                      )}
                      <button
                        onClick={() => toggle(rec.id)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                      >
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                      <div>
                        <div className="text-xs font-medium text-gray-500 mb-1">Reasoning</div>
                        <p className="text-sm text-gray-700">{rec.reason}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                          <div className="text-xs font-medium text-red-600 mb-1">Before</div>
                          <div className="text-sm text-gray-700">{rec.before}</div>
                        </div>
                        <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3">
                          <div className="text-xs font-medium text-emerald-600 mb-1">After</div>
                          <div className="text-sm text-gray-700">{rec.after}</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        Approver required: <span className="font-medium text-gray-700">{rec.approverRequired}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
