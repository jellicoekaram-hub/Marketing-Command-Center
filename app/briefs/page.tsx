"use client";
import { AppLayout } from "@/components/AppLayout";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

const hooks = [
  "This isn't just a home. It's your 10-year investment, fully managed.",
  "While others pitch payment plans, we show you the numbers that matter.",
  "Waterfront living in Abu Dhabi — from a developer who delivers on time.",
  "Lock in today. Watch the value grow. Project X by [Developer].",
];

const ctas = [
  "Get the investment breakdown →",
  "See the floor plans + ROI →",
  "Reserve your unit — limited release",
  "Talk to an advisor today",
  "Download the investment deck",
];

const triggers = ["Security", "Aspiration", "Location growth", "Belonging", "Payment plan", "Developer trust"];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy} className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors">
      {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
    </button>
  );
}

export default function CreativeBriefs() {
  return (
    <AppLayout breadcrumbs={["Marketing Command Center", "Creative Briefs"]}>
      <div className="p-6 space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Creative Direction</h1>
            <p className="text-gray-500 text-sm mt-1">Project X · Waterfront Apartments · Brief v2</p>
          </div>
          <div className="flex gap-2">
            <button className="border border-gray-300 text-gray-700 text-sm px-4 py-2 rounded-lg hover:bg-gray-50">Export PDF</button>
            <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">Send for approval</button>
          </div>
        </div>

        {/* Main Idea */}
        <div className="bg-gradient-to-br from-[#0f1623] to-[#1a2540] rounded-xl p-6 text-white">
          <div className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Central Idea</div>
          <h2 className="text-2xl font-bold leading-snug">
            &ldquo;Smart lifestyle investment, not another property offer.&rdquo;
          </h2>
          <p className="text-white/60 text-sm mt-3">
            Reframe the conversation from &apos;buy now&apos; to &apos;invest wisely&apos;. Appeal to buyers who are analytical, aspirational, and done with typical real estate noise.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Triggers */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Psychological Triggers</h3>
            <div className="flex flex-wrap gap-2">
              {triggers.map((t) => (
                <span key={t} className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-medium px-3 py-1.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Direction */}
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Approved CTAs</h3>
            <div className="space-y-2">
              {ctas.map((cta, i) => (
                <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700">{cta}</span>
                  <CopyButton text={cta} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hooks/Lines */}
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Primary Hook Lines</h3>
          <div className="space-y-3">
            {hooks.map((hook, i) => (
              <div key={i} className="flex items-start justify-between gap-3 border border-gray-100 rounded-lg p-4 hover:border-blue-200 hover:bg-blue-50/30 transition-colors group">
                <div className="flex items-start gap-3">
                  <span className="text-xs font-bold text-gray-400 mt-0.5 w-5">H{i + 1}</span>
                  <p className="text-sm text-gray-800 font-medium leading-relaxed">&ldquo;{hook}&rdquo;</p>
                </div>
                <CopyButton text={hook} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* DO */}
          <div className="bg-white border border-emerald-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-emerald-700 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-xs">✓</span>
              DO — Visual Direction
            </h3>
            <ul className="space-y-1.5 text-sm text-gray-700">
              {["Premium · clean · spacious · trustworthy", "Golden hour natural light photography", "Wide aerial waterfront shots", "Real people — aspirational but relatable", "Minimal text overlay on video", "Consistent brand palette (navy, gold, white)"].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5">•</span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* AVOID */}
          <div className="bg-white border border-red-200 rounded-xl p-5">
            <h3 className="text-sm font-semibold text-red-600 mb-3 flex items-center gap-2">
              <span className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center text-xs">✕</span>
              AVOID — Common Mistakes
            </h3>
            <ul className="space-y-1.5 text-sm text-gray-700">
              {["Crowded property posters · too many logos", "Generic skyline stock photography", "Countdown timer pressure tactics", "Multiple CTAs on one ad", "Price as primary headline (feels cheap)", "Overclaiming without proof points"].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5">•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
