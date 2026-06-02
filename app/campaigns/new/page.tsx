"use client";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Check } from "lucide-react";

const steps = [
  "Product Input", "Audience", "Competitors", "Creative Brief",
  "Assets", "Campaign Build", "Review", "Approval", "Launch"
];

export default function NewCampaign() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <AppLayout breadcrumbs={["Campaigns", "New Campaign"]}>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Step indicator */}
        <div className="mb-8">
          <div className="flex items-center gap-0">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${
                    i < currentStep
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : i === currentStep
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-gray-300 text-gray-400"
                  }`}>
                    {i < currentStep ? <Check size={14} /> : i + 1}
                  </div>
                  <span className={`mt-1.5 text-xs whitespace-nowrap ${i === currentStep ? "text-blue-600 font-medium" : "text-gray-400"}`}>
                    {step}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-1 mt-[-14px] ${i < currentStep ? "bg-emerald-500" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1 - Product Input */}
        {currentStep === 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Step 1 — Product Input</h2>
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Product Name</label>
                  <input
                    type="text"
                    defaultValue="Project X · Waterfront apartments"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                  <input
                    type="text"
                    defaultValue="Off-plan residential"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Target Market</label>
                  <input
                    type="text"
                    defaultValue="UAE — Abu Dhabi, Dubai"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Objective</label>
                  <input
                    type="text"
                    defaultValue="Lead generation · Qualified leads"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Total Budget</label>
                  <input
                    type="text"
                    defaultValue="AED 100,000 · 30 days"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Sales Capacity</label>
                  <input
                    type="text"
                    defaultValue="8 agents · 80 leads/wk"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Platforms</label>
                <div className="flex gap-3">
                  {["Meta", "Google", "TikTok", "LinkedIn"].map((platform) => (
                    <label key={platform} className={`flex items-center gap-2 border rounded-lg px-4 py-2.5 cursor-pointer transition-colors ${
                      ["Meta", "Google"].includes(platform)
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-gray-200 text-gray-500 hover:border-gray-300"
                    }`}>
                      <input
                        type="checkbox"
                        defaultChecked={["Meta", "Google"].includes(platform)}
                        className="w-4 h-4 accent-blue-600"
                      />
                      <span className="text-sm font-medium">{platform}</span>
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
                <div className="text-xs font-semibold text-blue-700 mb-1 uppercase tracking-wider">AI Pre-check</div>
                <p className="text-sm text-blue-700">
                  Based on inputs: budget of AED 100K over 30 days yields AED 3,333/day. Target CPL AED 200 suggests 500 leads needed. 
                  Sales capacity of 80/wk = 343/month — qualify rate must be 45%+. Strategy: Lead gen with qualification filter.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0}>
            ← Back
          </Button>
          <div className="flex gap-3">
            <Button variant="outline">Save Draft</Button>
            <Button onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}>
              Continue →
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
