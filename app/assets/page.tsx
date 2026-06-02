import { AppLayout } from "@/components/AppLayout";
import { assets } from "@/lib/mock-data";
import { Upload, CheckCircle, AlertCircle, XCircle, Clock } from "lucide-react";

const columns = ["REQUIRED", "UPLOADED", "UNDER REVIEW", "APPROVED", "REJECTED"] as const;

const colStyles: Record<string, { header: string; border: string; dot: string }> = {
  "REQUIRED": { header: "bg-gray-100 text-gray-600", border: "border-gray-200", dot: "bg-gray-400" },
  "UPLOADED": { header: "bg-blue-50 text-blue-600", border: "border-blue-100", dot: "bg-blue-400" },
  "UNDER REVIEW": { header: "bg-amber-50 text-amber-600", border: "border-amber-100", dot: "bg-amber-400" },
  "APPROVED": { header: "bg-emerald-50 text-emerald-600", border: "border-emerald-100", dot: "bg-emerald-400" },
  "REJECTED": { header: "bg-red-50 text-red-600", border: "border-red-100", dot: "bg-red-400" },
};

function ValidationIcon({ v }: { v: string }) {
  if (v === "pass") return <CheckCircle size={12} className="text-emerald-500" />;
  if (v === "warn") return <AlertCircle size={12} className="text-amber-500" />;
  if (v === "fail") return <XCircle size={12} className="text-red-500" />;
  return <Clock size={12} className="text-gray-400" />;
}

export default function Assets() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Assets Library"]}>
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assets Library</h1>
            <p className="text-gray-500 text-sm mt-1">Project X · 9 assets tracked · 2 approved</p>
          </div>
          <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Upload size={14} />
            Upload asset
          </button>
        </div>

        {/* Kanban */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((col) => {
            const colAssets = assets.filter((a) => a.status === col);
            const style = colStyles[col];
            return (
              <div key={col} className="flex-shrink-0 w-64">
                <div className={`rounded-lg px-3 py-2 mb-3 flex items-center gap-2 ${style.header}`}>
                  <div className={`w-2 h-2 rounded-full ${style.dot}`} />
                  <span className="text-xs font-bold uppercase tracking-wider">{col}</span>
                  <span className="ml-auto text-xs font-bold">{colAssets.length}</span>
                </div>
                <div className="space-y-3">
                  {colAssets.map((asset) => (
                    <div key={asset.id} className={`bg-white border ${style.border} rounded-xl p-4`}>
                      <div className="text-sm font-medium text-gray-800 mb-2 leading-snug">{asset.name}</div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                        <span>{asset.owner}</span>
                        <span>{asset.date}</span>
                      </div>
                      {/* Validation */}
                      <div className="border-t border-gray-100 pt-2.5 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">Technical</span>
                          <div className="flex items-center gap-1">
                            <ValidationIcon v={asset.tech} />
                            <span className={asset.tech === "pass" ? "text-emerald-600" : asset.tech === "warn" ? "text-amber-500" : asset.tech === "fail" ? "text-red-500" : "text-gray-400"}>
                              {asset.tech === "pass" ? "Pass" : asset.tech === "warn" ? "Review" : asset.tech === "fail" ? "Fail" : "Pending"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">Strategic</span>
                          <div className="flex items-center gap-1">
                            <ValidationIcon v={asset.strategic} />
                            <span className={asset.strategic === "pass" ? "text-emerald-600" : asset.strategic === "warn" ? "text-amber-500" : asset.strategic === "fail" ? "text-red-500" : "text-gray-400"}>
                              {asset.strategic === "pass" ? "Pass" : asset.strategic === "warn" ? "Review" : asset.strategic === "fail" ? "Fail" : "Pending"}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-500">Compliance</span>
                          <div className="flex items-center gap-1">
                            <ValidationIcon v={asset.compliance} />
                            <span className={asset.compliance === "pass" ? "text-emerald-600" : asset.compliance === "warn" ? "text-amber-500" : asset.compliance === "fail" ? "text-red-500" : "text-gray-400"}>
                              {asset.compliance === "pass" ? "Pass" : asset.compliance === "warn" ? "Review" : asset.compliance === "fail" ? "Fail" : "Pending"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
