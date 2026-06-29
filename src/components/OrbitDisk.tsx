"use client";

const ITEMS = ["React", "Next", "Node", "TS", "AWS", "AI", "PG", "Docker"];

export function OrbitDisk() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 grid place-items-center">
        <div className="glass grid h-32 w-32 place-items-center rounded-3xl text-sm font-semibold tracking-tight">
          <div className="text-center">
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Full Stack
            </div>
            <div className="mt-1 text-lg text-gradient">Engineer</div>
          </div>
        </div>
      </div>
      {[0, 1, 2].map((ring) => (
        <div
          key={ring}
          className="absolute inset-0"
          style={{
            animation: `spin ${40 + ring * 20}s linear infinite ${ring % 2 ? "reverse" : ""}`,
          }}
        >
          <div
            className="absolute rounded-full border border-dashed border-[color-mix(in_oklab,white_8%,transparent)]"
            style={{ inset: `${ring * 14 + 4}%` }}
          />
          {ITEMS.slice(ring * 2, ring * 2 + 3).map((it, i) => {
            const angle = (i / 3) * Math.PI * 2;
            const radius = 50 - (ring * 14 + 4);
            const x = 50 + Math.cos(angle) * radius;
            const y = 50 + Math.sin(angle) * radius;
            return (
              <span
                key={it}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--surface)] hairline px-2.5 py-1 text-[10px] font-medium text-muted-foreground"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {it}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}