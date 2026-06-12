"use client";

import { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from "lucide-react";
import { CheckedState, buildItemKey } from "@/lib/curriculum";

interface CategoryCardProps {
  category: string;
  items: string[];
  checked: CheckedState;
  onToggle: (key: string) => void;
}

const CATEGORY_ICONS: Record<string, string> = {
  JavaScript: "JS",
  "React.js": "⚛",
  "Next.js": "N",
  "Vue.js": "V",
  "HTML/CSS": "🎨",
  "Frontend System Design": "🏗",
  "API & Performance": "⚡",
  "Git & Collaboration": "🔀",
  "AI-Oriented Frontend Questions": "🤖",
  "Project-Based Questions": "💼",
};

const CATEGORY_COLORS: Record<string, string> = {
  JavaScript: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/30",
  "React.js": "from-cyan-500/20 to-cyan-600/10 border-cyan-500/30",
  "Next.js": "from-slate-400/20 to-slate-500/10 border-slate-400/30",
  "Vue.js": "from-green-500/20 to-green-600/10 border-green-500/30",
  "HTML/CSS": "from-orange-500/20 to-orange-600/10 border-orange-500/30",
  "Frontend System Design": "from-purple-500/20 to-purple-600/10 border-purple-500/30",
  "API & Performance": "from-blue-500/20 to-blue-600/10 border-blue-500/30",
  "Git & Collaboration": "from-rose-500/20 to-rose-600/10 border-rose-500/30",
  "AI-Oriented Frontend Questions": "from-violet-500/20 to-violet-600/10 border-violet-500/30",
  "Project-Based Questions": "from-amber-500/20 to-amber-600/10 border-amber-500/30",
};

const BADGE_COLORS: Record<string, string> = {
  JavaScript: "bg-yellow-500/20 text-yellow-400",
  "React.js": "bg-cyan-500/20 text-cyan-400",
  "Next.js": "bg-slate-400/20 text-slate-300",
  "Vue.js": "bg-green-500/20 text-green-400",
  "HTML/CSS": "bg-orange-500/20 text-orange-400",
  "Frontend System Design": "bg-purple-500/20 text-purple-400",
  "API & Performance": "bg-blue-500/20 text-blue-400",
  "Git & Collaboration": "bg-rose-500/20 text-rose-400",
  "AI-Oriented Frontend Questions": "bg-violet-500/20 text-violet-400",
  "Project-Based Questions": "bg-amber-500/20 text-amber-400",
};

export default function CategoryCard({
  category,
  items,
  checked,
  onToggle,
}: CategoryCardProps) {
  const [open, setOpen] = useState(false);

  const completedCount = items.filter((item) =>
    checked[buildItemKey(category, item)]
  ).length;
  const pct = Math.round((completedCount / items.length) * 100);
  const allDone = completedCount === items.length;

  const colorClass = CATEGORY_COLORS[category] ?? "from-gray-700/20 to-gray-800/10 border-gray-600/30";
  const badgeColor = BADGE_COLORS[category] ?? "bg-gray-600/20 text-gray-400";
  const icon = CATEGORY_ICONS[category] ?? "📌";

  return (
    <div
      className={`rounded-2xl border bg-gradient-to-br ${colorClass} overflow-hidden transition-all duration-200`}
    >
      {/* Header */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center gap-3 px-4 py-4 text-left active:scale-[0.99] transition-transform"
        aria-expanded={open}
      >
        <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-gray-800/60 flex items-center justify-center text-base font-bold text-gray-200">
          {icon}
        </span>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-100 text-sm leading-tight">
              {category}
            </span>
            {allDone && (
              <span className="text-xs px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-medium">
                Done ✓
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex-1 h-1.5 bg-gray-800/60 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-md flex-shrink-0 ${badgeColor}`}>
              {completedCount}/{items.length}
            </span>
          </div>
        </div>

        <span className="flex-shrink-0 text-gray-400">
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>

      {/* Items list */}
      {open && (
        <ul className="border-t border-gray-700/40 divide-y divide-gray-700/30">
          {items.map((item) => {
            const key = buildItemKey(category, item);
            const isDone = !!checked[key];
            return (
              <li key={key}>
                <button
                  onClick={() => onToggle(key)}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-gray-700/30 transition-colors"
                >
                  <span className="flex-shrink-0">
                    {isDone ? (
                      <CheckCircle2 size={20} className="text-emerald-400" />
                    ) : (
                      <Circle size={20} className="text-gray-600" />
                    )}
                  </span>
                  <span
                    className={`text-sm leading-snug transition-colors ${
                      isDone
                        ? "text-gray-500 line-through"
                        : "text-gray-200"
                    }`}
                  >
                    {item}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
