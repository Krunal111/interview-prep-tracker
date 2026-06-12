"use client";

import { useState } from "react";
import { RotateCcw, AlertTriangle, X } from "lucide-react";

interface ResetButtonProps {
  onReset: () => void;
}

export default function ResetButton({ onReset }: ResetButtonProps) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="flex items-center gap-2 flex-wrap justify-center">
        <span className="flex items-center gap-1.5 text-amber-400 text-sm">
          <AlertTriangle size={14} />
          Reset all progress?
        </span>
        <button
          onClick={() => {
            onReset();
            setConfirming(false);
          }}
          className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30 text-sm font-medium active:scale-95 transition-transform"
        >
          Yes, reset
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="p-1.5 rounded-lg bg-gray-700/50 text-gray-400 border border-gray-600/30 active:scale-95 transition-transform"
        >
          <X size={14} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800 border border-gray-700 text-gray-400 text-sm font-medium hover:text-red-400 hover:border-red-500/40 active:scale-95 transition-all"
    >
      <RotateCcw size={14} />
      Reset All Progress
    </button>
  );
}
