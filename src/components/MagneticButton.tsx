"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  as?: "button" | "a";
  href?: string;
  className?: string;
};

export function MagneticButton({
  variant = "primary",
  children,
  className = "",
  as = "button",
  href,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-[background,box-shadow,color] duration-300 will-change-transform";
  const styles = {
    primary:
      "bg-[var(--brand)] text-[oklch(0.16_0.02_250)] hover:shadow-[var(--shadow-elegant)]",
    secondary: "glass text-foreground hover:bg-[var(--surface-elevated)]",
    ghost: "text-muted-foreground hover:text-foreground",
  }[variant];

  const Comp: any = as;
  return (
    <span onMouseMove={onMove} onMouseLeave={onLeave} className="inline-block">
      <Comp
        ref={ref as any}
        href={href}
        className={`${base} ${styles} ${className}`}
        style={{
          transition:
            "transform 0.35s cubic-bezier(0.22,1,0.36,1), background 0.3s, box-shadow 0.3s",
        }}
        {...rest}
      >
        {children}
      </Comp>
    </span>
  );
}