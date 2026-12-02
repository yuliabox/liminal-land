import { useEffect, useState } from "react";
import { formatIsraelTime } from "@/lib/israel-time";

/** Small VHS-style date and time stamp, always in Israel time. Filled in by the browser. */
export function IsraelClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const stamp = now ? formatIsraelTime(now) : { date: "--.--.----", time: "--:--:--" };

  return (
    <div className={`font-mono text-base leading-tight text-fluorescent/85 sm:text-lg ${className}`}>
      <p className="font-sans text-xs text-void-foreground/70">שעון ישראל</p>
      <p dir="ltr" data-testid="israel-clock" className="tracking-widest">
        {stamp.date} · {stamp.time}
      </p>
    </div>
  );
}
