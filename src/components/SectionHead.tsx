export function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="reveal text-center">
      <div className="text-xs uppercase tracking-[0.22em] text-[var(--brand)]">{eyebrow}</div>
      <h2 className="text-gradient mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      <div className="mx-auto mt-5 h-px w-12 bg-[var(--brand)]/60" />
    </div>
  );
}