"use client";
import { AppLayout } from "@/components/AppLayout";
import { approvalGates } from "@/lib/mock-data";
import { CheckCircle, Clock, Lock, AlertCircle, FileText } from "lucide-react";
import { useState } from "react";

const statusIcon = {
  approved: <CheckCircle size={20} className="text-emerald-500" />,
  pending: <Clock size={20} className="text-amber-500" />,
  locked: <Lock size={20} className="text-gray-300" />,
};

const statusStyles = {
  approved: "border-emerald-200 bg-emerald-50",
  pending: "border-amber-200 bg-amber-50",
  locked: "border-gray-200 bg-gray-50",
};

const riskStyles: Record<string, string> = {
  LOW: "bg-emerald-100 text-emerald-700",
  MEDIUM: "bg-amber-100 text-amber-700",
  HIGH: "bg-red-100 text-red-700",
  "—": "bg-gray-100 text-gray-400",
};

export default function Approvals() {
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Approvals"]}>
      <div className="p-6 max-w-4xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Approval Gates</h1>
          <p className="text-gray-500 text-sm mt-1">Project X · 4 gates · Gate 01 approved · Awaiting Gate 02</p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-0 mb-2">
          {approvalGates.map((gate, i) => (
            <div key={gate.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                  gate.status === "approved" ? "border-emerald-500 bg-emerald-500" :
                  gate.status === "pending" ? "border-amber-400 bg-amber-400" :
                  "border-gray-200 bg-white"
                }`}>
                  {gate.status === "approved" ? <CheckCircle size={18} className="text-white" /> :
                   gate.status === "pending" ? <Clock size={18} className="text-white" /> :
                   <Lock size={18} className="text-gray-300" />}
                </div>
                <div className="text-xs text-gray-500 mt-1 text-center">{gate.gate}</div>
              </div>
              {i < approvalGates.length - 1 && (
                <div className={`h-0.5 flex-1 mx-1 ${gate.status === "approved" ? "bg-emerald-400" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Gate cards */}
        <div className="space-y-4">
          {approvalGates.map((gate) => (
            <div key={gate.id} className={`border rounded-xl overflow-hidden ${statusStyles[gate.status]}`}>
              <div className="px-6 py-4 flex items-start justify-between">
                <div className="flex items-start gap-3">
                  {statusIcon[gate.status]}
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{gate.gate}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${riskStyles[gate.risk]}`}>
                        Risk: {gate.risk}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900">{gate.title}</h3>
                    <div className="text-xs text-gray-500 mt-0.5">
                      <span className="font-medium text-gray-700">{gate.approver}</span> · {gate.approverName}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">{gate.timestamp}</div>
                  </div>
                </div>
                <div>
                  {gate.status === "approved" && (
                    <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <CheckCircle size={12} /> APPROVED
                    </span>
                  )}
                  {gate.status === "pending" && (
                    <span className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <AlertCircle size={12} /> ACTION REQUIRED
                    </span>
                  )}
                  {gate.status === "locked" && (
                    <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-400 text-xs font-semibold px-3 py-1.5 rounded-full">
                      <Lock size={12} /> LOCKED
                    </span>
                  )}
                </div>
              </div>

              {gate.evidence.length > 0 && (
                <div className="px-6 pb-4">
                  <div className="text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Evidence</div>
                  <div className="flex flex-wrap gap-2">
                    {gate.evidence.map((ev, i) => (
                      <span key={i} className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-lg">
                        <FileText size={11} /> {ev}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {gate.status === "approved" && gate.note && (
                <div className="px-6 pb-4">
                  <div className="bg-white/70 border border-emerald-200 rounded-lg px-3 py-2 text-xs text-gray-600 italic">
                    &ldquo;{gate.note}&rdquo;
                  </div>
                </div>
              )}

              {gate.status === "pending" && (
                <div className="px-6 pb-5">
                  <div className="mb-3">
                    <label className="text-xs font-medium text-gray-500 block mb-1">Reviewer Note (optional)</label>
                    <textarea
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      rows={2}
                      placeholder="Add a note for the requester..."
                      value={notes[gate.id] || ""}
                      onChange={(e) => setNotes({ ...notes, [gate.id]: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-emerald-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-emerald-700 font-medium">
                      ✓ Approve
                    </button>
                    <button className="flex-1 border border-amber-300 text-amber-700 text-sm px-4 py-2 rounded-lg hover:bg-amber-50 font-medium">
                      ↺ Request Changes
                    </button>
                    <button className="flex-1 border border-red-300 text-red-600 text-sm px-4 py-2 rounded-lg hover:bg-red-50 font-medium">
                      ✕ Reject
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
