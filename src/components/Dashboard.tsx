"use client";

import { useState, useEffect, useCallback } from "react";
import { curriculum, CheckedState, getCheckedCount, getTotalItems } from "@/lib/curriculum";
import { loadChecked, saveChecked, clearChecked } from "@/lib/storage";
import ProgressBar from "./ProgressBar";
import CategoryCard from "./CategoryCard";
import ResetButton from "./ResetButton";
import { BrainCircuit } from "lucide-react";

export default function Dashboard() {
  const [checked, setChecked] = useState<CheckedState>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setChecked(loadChecked());
    setMounted(true);
  }, []);

  const handleToggle = useCallback((key: string) => {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      saveChecked(next);
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    clearChecked();
    setChecked({});
  }, []);

  const total = getTotalItems();
  const completed = mounted ? getCheckedCount(checked) : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col">
      <ProgressBar completed={completed} total={total} />

      <main className="flex-1 px-4 pb-8 max-w-2xl mx-auto w-full">
        {/* Header */}
        <div className="pt-6 pb-5">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center flex-shrink-0">
              <BrainCircuit size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white leading-tight">
                Interview Prep Tracker
              </h1>
              <p className="text-xs text-gray-500 mt-0.5">Frontend curriculum checklist</p>
            </div>
          </div>
        </div>

        {/* Category cards */}
        <div className="flex flex-col gap-3">
          {curriculum.map((cat) => (
            <CategoryCard
              key={cat.category}
              category={cat.category}
              items={cat.items}
              checked={checked}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-center gap-4">
          <ResetButton onReset={handleReset} />
          <p className="text-xs text-gray-600">
            Progress saved automatically · {total} topics total
          </p>
        </footer>
      </main>
    </div>
  );
}
