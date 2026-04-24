"use client";

import { useState, useEffect } from "react";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 15, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const target = Date.now() + 15 * 24 * 60 * 60 * 1000;
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.mins },
    { label: "Secs", value: timeLeft.secs },
  ];

  return (
    <div className="flex items-center gap-3">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-mts-surface-2 border border-mts-border flex items-center justify-center">
              <span className="text-xl sm:text-2xl font-bold text-mts-accent-light tabular-nums">{pad(u.value)}</span>
            </div>
            <span className="text-[10px] text-mts-text-muted mt-1 uppercase tracking-wider">{u.label}</span>
          </div>
          {i < units.length - 1 && (
            <span className="text-mts-accent-light/40 text-lg font-bold mb-4">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
