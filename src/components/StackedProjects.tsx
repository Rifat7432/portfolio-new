"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

export type StackedProject = {
  category: string;
  name: string;
  desc: string;
  features: string[];
  tech: string[];
  img: string;
  imgSizes?: string;
  liveLink: string;
  githubLink: string;
};

export function StackedProjects({ projects }: { projects: StackedProject[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const cards = Array.from(wrap.querySelectorAll<HTMLElement>("[data-stack-card]"));

    const onScroll = () => {
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.transform = "scale(1) translateY(0)";
          card.style.opacity = "1";
          return;
        }
        const nextRect = next.getBoundingClientRect();
        const start = vh;
        const end = vh * 0.2;
        const p = Math.min(1, Math.max(0, (start - nextRect.top) / (start - end)));
        const scale = 1 - p * 0.08;
        const ty = -p * 40;
        const opacity = 1 - p * 0.35;
        card.style.transform = `scale(${scale}) translateY(${ty}px)`;
        card.style.opacity = `${opacity}`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [projects.length]);

  return (
    <div ref={wrapRef} className="relative mt-16">
      {projects.map((p, i) => (
        <div
          key={p.name}
          className="sticky"
          style={{ top: `calc(6rem + ${i * 16}px)`, zIndex: i + 1 }}
        >
          <div className="group relative mb-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-60 blur-2xl transition-opacity duration-700 group-hover:opacity-90"
              style={{
                background:
                  "linear-gradient(120deg, color-mix(in oklab, var(--brand) 22%, transparent), transparent 45%, color-mix(in oklab, var(--brand) 14%, transparent))",
              }}
            />
            <article
              data-stack-card
              className="glass hairline relative grid origin-top overflow-hidden rounded-[2rem] bg-[var(--surface)] p-6 will-change-transform md:p-10 lg:grid-cols-2 lg:gap-12"
              style={{
                transition:
                  "transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease",
                boxShadow:
                  "0 30px 80px -40px color-mix(in oklab, var(--brand) 45%, transparent), inset 0 1px 0 0 color-mix(in oklab, white 6%, transparent)",
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-50"
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in oklab, var(--brand) 35%, transparent), transparent 70%)",
                  filter: "blur(40px)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-30"
                style={{
                  background:
                    "radial-gradient(closest-side, color-mix(in oklab, var(--brand) 25%, transparent), transparent 70%)",
                  filter: "blur(50px)",
                }}
              />

              <div className="group/image relative overflow-hidden rounded-2xl hairline">
                <img
                  src={p.img}
                  sizes={p.imgSizes}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  // width={1024}
                  // height={1024}
                  className="aspect-[4/3] h-full w-full  transition-transform duration-[900ms] ease-out group-hover/image:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--brand)]/10 via-transparent to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                <div className="absolute left-4 top-4 glass hairline rounded-full px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground shadow-lg">
                  <span className="text-[var(--brand)]">0{i + 1}</span>
                  <span className="mx-1 opacity-50">/</span>
                  <span>0{projects.length}</span>
                </div>
              </div>

              <div className="relative flex flex-col justify-center pt-6 lg:pt-0">
                <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--brand)]">
                  {p.category}
                </div>
                <h3 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
                  {p.name}
                </h3>
                <p className="mt-5 max-w-xl text-[1.02rem] font-light leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <ul className="mt-7 grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-muted-foreground">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]"
                        style={{
                          boxShadow:
                            "0 0 10px color-mix(in oklab, var(--brand) 70%, transparent)",
                        }}
                      />
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="hairline rounded-full bg-white/[0.04] px-3 py-1 text-[11px] font-medium tracking-wide text-muted-foreground transition-colors hover:border-[color-mix(in_oklab,var(--brand)_40%,transparent)] hover:text-[var(--brand)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <MagneticButton as="a" href={p.liveLink} variant="primary" className="!px-6 !py-3 text-xs">
                    Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                  <MagneticButton
                    as="a"
                    href={p.githubLink}
                    variant="secondary"
                    className="!px-6 !py-3 text-xs"
                  >
                    <GitBranch className="h-3.5 w-3.5" /> GitHub
                  </MagneticButton>
                </div>
              </div>
            </article>
          </div>
        </div>
      ))}
      <div aria-hidden className="h-[30vh]" />
    </div>
  );
}