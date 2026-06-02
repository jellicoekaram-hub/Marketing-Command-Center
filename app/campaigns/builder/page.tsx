import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Search, Target, Globe, Layout } from "lucide-react";

export default function CampaignBuilder() {
  return (
    <AppLayout breadcrumbs={["Campaigns", "Campaign Builder"]}>
      <div className="p-6 space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Campaign Builder</h1>
            <p className="text-gray-500 text-sm mt-1">Project X · Waterfront Apartments · May 2026 Launch</p>
          </div>
          <div className="flex gap-2">
            <button className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">Save Draft</button>
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">Submit for Review →</button>
          </div>
        </div>

        {/* Google Section */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3 bg-blue-50">
            <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center">
              <Search size={13} className="text-white" />
            </div>
            <h2 className="font-semibold text-gray-900">Google Ads</h2>
            <Badge variant="google">Search Campaign</Badge>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-gray-500 mb-1">Campaign Name</div>
                <div className="font-mono text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-700">
                  GOOGLE_Search_ProjectX_AUH_Investors_May26_V1
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Type</div>
                  <div className="text-sm font-medium text-gray-900">Search</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Daily Budget</div>
                  <div className="text-sm font-medium text-gray-900">AED 1,333</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Conversion</div>
                  <div className="text-sm font-medium text-gray-900">Qualified Lead</div>
                </div>
              </div>
            </div>

            {/* Ad Groups */}
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Ad Groups</div>
              <div className="space-y-2">
                {[
                  { name: "Investors — Abu Dhabi", keywords: 18, headlines: 12, status: "Active" },
                  { name: "End Users — Waterfront", keywords: 14, headlines: 10, status: "Active" },
                  { name: "Brand + Developer", keywords: 8, headlines: 8, status: "Paused" },
                ].map((ag, i) => (
                  <div key={i} className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${ag.status === "Active" ? "bg-emerald-400" : "bg-gray-300"}`} />
                      <span className="text-sm font-medium text-gray-800">{ag.name}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>{ag.keywords} keywords</span>
                      <span>{ag.headlines} RSA headlines</span>
                      <span className={`font-medium ${ag.status === "Active" ? "text-emerald-600" : "text-gray-400"}`}>{ag.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Naming convention note */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-xs text-gray-500">
          <span className="font-semibold text-gray-700">Naming convention:</span>{" "}
          <span className="font-mono">{"{Platform}_{Objective}_{Product}_{Market}_{Audience}_{Date}_{Version}"}</span>
        </div>

        {/* Meta Section */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3 bg-indigo-50">
            <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center">
              <Target size={13} className="text-white" />
            </div>
            <h2 className="font-semibold text-gray-900">Meta Ads</h2>
            <Badge variant="meta">Lead Generation</Badge>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-gray-500 mb-1">Campaign Name</div>
                <div className="font-mono text-xs bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-gray-700">
                  META_LeadGen_ProjectX_AUH_Investors_May26_V1
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Objective</div>
                  <div className="text-sm font-medium text-gray-900">Leads</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Budget Type</div>
                  <div className="text-sm font-medium text-gray-900">Advantage+ CBO</div>
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 mb-1">Special Cat.</div>
                  <div className="text-sm font-medium text-gray-900">None</div>
                </div>
              </div>
            </div>

            {/* Ad Sets */}
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Ad Sets</div>
              <div className="space-y-2">
                {[
                  { name: "Investors · AUH · Broad", geo: "Abu Dhabi", placements: "Feeds + Stories", optimization: "Lead volume", status: "Active" },
                  { name: "End Users · UAE · Lookalike", geo: "UAE wide", placements: "Feeds only", optimization: "Qual. lead", status: "Active" },
                  { name: "Retarget · Website visitors", geo: "UAE", placements: "All placements", optimization: "Link clicks", status: "Active" },
                ].map((as_, i) => (
                  <div key={i} className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${as_.status === "Active" ? "bg-emerald-400" : "bg-gray-300"}`} />
                        <span className="text-sm font-medium text-gray-800">{as_.name}</span>
                      </div>
                      <span className={`text-xs font-medium ${as_.status === "Active" ? "text-emerald-600" : "text-gray-400"}`}>{as_.status}</span>
                    </div>
                    <div className="flex gap-4 text-xs text-gray-500 ml-4">
                      <span className="flex items-center gap-1"><Globe size={11} /> {as_.geo}</span>
                      <span className="flex items-center gap-1"><Layout size={11} /> {as_.placements}</span>
                      <span className="flex items-center gap-1"><Target size={11} /> {as_.optimization}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Governance notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">!</span>
          </div>
          <div>
            <div className="text-sm font-semibold text-amber-800">All campaigns created PAUSED</div>
            <p className="text-xs text-amber-700 mt-0.5">
              No ad will go live until Gate 04 (Senior + Finance) approval is recorded. Every mutate operation is
              logged to the governance trail with approver, timestamp, and reason.
            </p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
