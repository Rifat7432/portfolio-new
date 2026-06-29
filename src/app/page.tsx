"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Mail,
  FileDown,
  GitBranch,
  Quote,
} from "lucide-react";
import { CustomCursor } from "@/components/CustomCursor";
import { MagneticButton } from "@/components/MagneticButton";
import { CountUp } from "@/components/CountUp";
import { StackedProjects } from "@/components/StackedProjects";
import { OrbitDisk } from "@/components/OrbitDisk";
import { SectionHead } from "@/components/SectionHead";
import { useReveal } from "@/hooks/use-reveal";
import {
  NAV,
  TECH,
  TRUST,
  TIMELINE,
  PROJECTS,
  CAPS,
  PROCESS,
  ESSAYS,
} from "@/data/portfolio";
import Image from "next/image";

export default function Page() {
  useReveal();
  const heroRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 12;
      setParallax({ x, y });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  const downloadPdf = () => {
    const link = document.createElement("a");
    link.href =
      "https://drive.google.com/uc?export=download&id=1Vh3aNPbFWYNxGGtqWZ0s_Xo78tjIbmNC";
    link.target = "_blank";
    link.click();
  };
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <CustomCursor />
      {/* NAV */}
      <header className="fixed top-4 left-1/2 z-50 w-[min(96%,1100px)] -translate-x-1/2 animate-fade-in">
        <nav className="glass flex items-center justify-between gap-4 rounded-full px-4 py-2 sm:px-6">
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight"
          >
            {/* <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--brand)] text-[oklch(0.16_0.02_250)] text-xs font-bold">
              M
            </span> */}
            <span className="hidden sm:inline">MD Rifat</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-1.5 text-xs text-muted-foreground transition hover:bg-[var(--surface-elevated)] hover:text-foreground"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <MagneticButton
            as="a"
            href="#contact"
            variant="primary"
            className="!px-4 !py-2 text-xs"
          >
            Hire me
          </MagneticButton>
        </nav>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative mx-auto flex min-h-[100vh] w-[min(94%,1200px)] flex-col items-stretch justify-center gap-12 pt-32 pb-20 lg:flex-row lg:items-center lg:gap-16"
      >
        <div className="flex-1">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_oklab,white_10%,transparent)] bg-[var(--surface)] px-3 py-1 text-xs text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--brand)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--brand)]" />
            </span>
            Available for new opportunities
          </div>
          <h1
            className="text-gradient text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-tight animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            MD Rifat
          </h1>
          <p
            className="mt-6 max-w-xl text-[clamp(1.05rem,1.6vw,1.35rem)] leading-relaxed text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
            Building scalable web, mobile and{" "}
            <span className="text-foreground">AI-powered</span> products for
            modern businesses.
          </p>
          <p
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/80 animate-fade-up"
            style={{ animationDelay: "0.35s" }}
          >
            Full Stack Developer with 1.5+ years of experience specializing in
            React, Next.js, Node.js, TypeScript, and AI integrations.
          </p>
          <div
            className="mt-8 flex flex-wrap items-center gap-3 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            <MagneticButton as="a" href="#work" variant="primary">
              View Selected Work <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#"
              onClick={downloadPdf}
              variant="secondary"
            >
              <FileDown className="h-4 w-4" /> Download Resume
            </MagneticButton>
          </div>
        </div>

        <div
          className="relative flex-1 animate-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          <div
            className="relative mx-auto aspect-square w-full max-w-[520px]"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: "transform 0.4s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            <div className="absolute inset-8 rounded-[2rem] bg-gradient-to-br from-[color-mix(in_oklab,var(--brand)_20%,transparent)] to-transparent blur-3xl" />
            <div className="absolute inset-0 animate-float-slow">
              <OrbitDisk />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="relative overflow-hidden border-y border-[color-mix(in_oklab,white_6%,transparent)] bg-[color-mix(in_oklab,var(--surface)_60%,transparent)] py-5">
        <div className="group flex">
          <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
            {[...TRUST, ...TRUST].map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground"
              >
                <span className="h-1 w-1 rounded-full bg-[var(--brand)]" /> {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto w-[min(94%,1200px)] py-28 lg:py-36"
      >
        <div className="grid gap-12 lg:grid-cols-[40%_1fr] lg:gap-20">
          <div className="reveal relative">
            <div className="relative overflow-hidden rounded-3xl hairline">
              <img
                src="/portrait.jpg"
                alt="MD Rifat portrait"
                loading="lazy"
                decoding="async"
                width={1024}
                height={1024}
                className="h-full w-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 text-xs text-muted-foreground">
              <div className="text-foreground">Based in Dhaka, Bangladesh</div>
              Working worldwide · Remote
            </div>
          </div>
          <div className="reveal">
            <div className="mb-3 text-xs uppercase tracking-[0.2em] text-[var(--brand)]">
              About
            </div>
            <h2 className="text-gradient text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Who I Am, What I Build,
              <br />
              How I Think
            </h2>
            <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-muted-foreground">
              <p>
                I&apos;m a full stack developer focused on shipping
                production-grade software — not demos. From requirement analysis
                to deployment and monitoring, I own the system end-to-end.
              </p>
              <p>
                My approach combines product thinking with deep engineering:
                clean architectures, scalable APIs, thoughtful UX, and AI woven
                in where it earns its place. I optimize for reliability,
                velocity, and long-term maintainability.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { n: 20, s: "+", l: "APIs Built" },
                { n: 10, s: "+", l: "Deployments" },
                { n: 5, s: "+", l: "SaaS Products" },
              ].map((m) => (
                <div key={m.l} className="glass rounded-2xl p-5">
                  <div className="text-3xl font-semibold tracking-tight">
                    <CountUp to={m.n} suffix={m.s} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {m.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto w-[min(94%,1100px)] py-28">
        <SectionHead eyebrow="Experience" title="Professional Journey" />
        <div className="relative mt-16">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[var(--brand)] via-[color-mix(in_oklab,white_10%,transparent)] to-transparent md:left-1/2" />
          {TIMELINE.map((t, i) => {
            const isRight = i % 2 === 0;
            const card = (
              <div className="glass rounded-2xl p-5 transition-transform duration-500 hover:-translate-y-1">
                <div className="text-xs uppercase tracking-[0.18em] text-[var(--brand)]">
                  {t.period}
                </div>
                <h3 className="mt-2 text-xl font-semibold">{t.role}</h3>
                <div className="text-sm text-muted-foreground">{t.company}</div>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {t.points.map((p, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--brand)]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            );
            return (
              <div
                key={i}
                className="reveal relative mb-12 grid items-start gap-6 pl-12 md:grid-cols-2 md:pl-0"
              >
                <div className="absolute left-2.5 top-2 h-3 w-3 rounded-full bg-[var(--brand)] ring-4 ring-[var(--background)] md:left-[calc(50%-6px)]" />
                {isRight ? (
                  <>
                    <div className="hidden md:block" />
                    <div className="md:pl-10">{card}</div>
                  </>
                ) : (
                  <>
                    <div className="md:pr-10">{card}</div>
                    <div className="hidden md:block" />
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="mx-auto w-[min(94%,1200px)] py-28">
        <SectionHead eyebrow="Selected Work" title="Products I've shipped" />
        <StackedProjects projects={PROJECTS} />
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="mx-auto w-[min(94%,1200px)] py-28">
        <SectionHead
          eyebrow="Engineering Capabilities"
          title="A full surface area"
        />
        <div className="mt-14 grid auto-rows-fr gap-4 md:grid-cols-3">
          {CAPS.map((c) => (
            <div
              key={c.title}
              className="reveal glass group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:brand-glow"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-elevated)] text-[var(--brand)]">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.desc}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[color-mix(in_oklab,white_8%,transparent)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[color-mix(in_oklab,var(--brand)_30%,transparent)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK MARQUEE */}
      <section className="relative overflow-hidden border-y border-[color-mix(in_oklab,white_6%,transparent)] py-8">
        <div className="group flex">
          <div className="animate-marquee flex shrink-0 items-center gap-3 pr-3 group-hover:[animation-play-state:paused]">
            {[...TECH, ...TECH].map((t, i) => (
              <span
                key={i}
                className="hairline rounded-full bg-[var(--surface)] px-4 py-2 text-xs font-medium text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="mx-auto w-[min(94%,1200px)] py-28">
        <SectionHead eyebrow="How I Work" title="From idea to production" />
        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[color-mix(in_oklab,var(--brand)_40%,transparent)] to-transparent md:block" />
          {PROCESS.map((s, i) => (
            <div
              key={s.title}
              className="reveal relative"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="glass relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl">
                <s.icon className="h-5 w-5 text-[var(--brand)]" />
              </div>
              <div className="mt-5 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
                0{i + 1}
              </div>
              <h3 className="mt-1 text-center text-lg font-semibold">
                {s.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[200px] text-center text-xs leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WRITING */}
      {ESSAYS.length > 0 && (
        <section id="writing" className="mx-auto w-[min(94%,1200px)] py-28">
          <SectionHead eyebrow="Latest Writings" title="Notes from the build" />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            {ESSAYS.filter((e) => e.featured).map((a) => (
              <article
                key={a.title}
                className="reveal glass group relative overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={a.img}
                    alt={a.title}
                    loading="lazy"
                    decoding="async"
                    width={1024}
                    height={640}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-xs uppercase tracking-[0.18em] text-[var(--brand)]">
                    {a.tag}
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold leading-snug">
                    {a.title}
                  </h3>
                  {"desc" in a && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {a.desc}
                    </p>
                  )}
                </div>
              </article>
            ))}
            <div className="grid gap-5">
              {ESSAYS.filter((e) => !e.featured).map((a) => (
                <article
                  key={a.title}
                  className="reveal glass group relative overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={a.img}
                      alt={a.title}
                      loading="lazy"
                      decoding="async"
                      width={1024}
                      height={640}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                  </div>
                  <div className="relative -mt-10 p-6">
                    <div className="text-xs uppercase tracking-[0.18em] text-[var(--brand)]">
                      {a.tag}
                    </div>
                    <h3 className="mt-2 text-lg font-semibold leading-snug">
                      {a.title}
                    </h3>
                    <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground">
                      <span className="story-link">Read essay</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIAL */}
      <section className="relative mx-auto w-[min(94%,900px)] py-28">
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-[70%] w-[70%] rounded-full bg-[color-mix(in_oklab,var(--brand)_12%,transparent)] blur-[100px]" />
        </div>
        <div className="reveal glass group relative overflow-hidden rounded-3xl p-10 text-center transition-all duration-700 hover:-translate-y-1 hover:brand-glow md:p-16">
          <div className="absolute -inset-px rounded-[inherit] bg-gradient-to-br from-[color-mix(in_oklab,var(--brand)_25%,transparent)] via-transparent to-[color-mix(in_oklab,var(--brand-glow)_20%,transparent)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-[color-mix(in_oklab,var(--brand)_20%,transparent)] blur-3xl opacity-60" />
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-[color-mix(in_oklab,var(--brand-glow)_18%,transparent)] blur-3xl opacity-60" />
          <div className="relative">
            <div className="mx-auto mb-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[color-mix(in_oklab,var(--brand)_30%,transparent)] bg-[color-mix(in_oklab,var(--brand)_10%,transparent)] text-[var(--brand)] shadow-[0_0_30px_-8px_color-mix(in_oklab,var(--brand)_40%,transparent)]">
              <Quote className="h-5 w-5 fill-current" />
            </div>
            <p className="text-xl font-medium leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
              Rifat understands project requirements deeply and turns them into
              scalable, production-ready solutions with clean architecture,
              reliable performance, and exceptional attention to quality.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <div className="relative h-12 w-12 rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--brand-glow)] p-0.5 shadow-[0_0_20px_-4px_color-mix(in_oklab,var(--brand)_50%,transparent)]">
                <div className="h-full w-full rounded-full bg-[var(--surface-elevated)]" >
                  <Image src="/arnob.jpg" alt="Abu Torab Arnob" width={48} height={48} className="rounded-full" />
                </div>
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold">Abu Torab Arnob</div>
                <div className="text-xs text-muted-foreground">
                  Team Lead & Front-End Developer at Spark Tech Agency
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative mx-auto flex min-h-[70vh] w-[min(94%,1100px)] flex-col items-center justify-center py-28 text-center"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color-mix(in_oklab,var(--brand)_18%,transparent)] blur-[120px]" />
        </div>
        <div className="reveal">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--brand)]">
            Contact
          </div>
          <h2 className="text-gradient mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
            Let&apos;s build something great together
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Available for Full-Time Roles, Product Development and Freelance
            Opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <MagneticButton
              as="a"
              href="mailto:md.rifat.taluckdar@gmail.com"
              variant="primary"
            >
              <Mail className="h-4 w-4" /> Email
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://linkedin.com/in/md-rifat-taluckda"
              variant="secondary"
            >
              <BriefcaseBusiness className="h-4 w-4" /> LinkedIn
            </MagneticButton>
            <MagneticButton
              as="a"
              href="https://github.com/Rifat7432"
              variant="secondary"
            >
              <GitBranch className="h-4 w-4" /> GitHub
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#"
              onClick={downloadPdf}
              variant="secondary"
            >
              <FileDown className="h-4 w-4" /> Resume
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[color-mix(in_oklab,white_6%,transparent)] py-12">
        <div className="mx-auto grid w-[min(94%,1100px)] gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              {/* <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--brand)] text-[oklch(0.16_0.02_250)] text-xs font-bold">
                M
              </span> */}
              MD Rifat
            </div>
            <p className="mt-3 max-w-xs text-xs text-muted-foreground">
              Full Stack Developer building thoughtful, production-grade
              software.
            </p>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Navigation
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="story-link text-muted-foreground hover:text-foreground"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Connect
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  className="story-link inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  href="mailto:md.rifat.taluckdar@gmail.com"
                >
                  <Mail className="h-3.5 w-3.5" /> md.rifat.taluckdar@gmail.com
                </a>
              </li>
              <li>
                <a
                  className="story-link inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  href="https://github.com/Rifat7432"
                >
                  <GitBranch className="h-3.5 w-3.5" /> github.com/Rifat7432
                </a>
              </li>
              <li>
                <a
                  className="story-link inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                  href="https://linkedin.com/in/md-rifat-taluckda"
                >
                  <BriefcaseBusiness className="h-3.5 w-3.5" />{" "}
                  linkedin.com/in/md-rifat-taluckda
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 w-[min(94%,1100px)] border-t border-[color-mix(in_oklab,white_6%,transparent)] pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} MD Rifat. Crafted with intention.
        </div>
      </footer>
    </div>
  );
}
