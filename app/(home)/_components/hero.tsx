import {
  BadgeCheck,
  Briefcase,
  Building2,
  ChevronDown,
  Clock,
  Gavel,
  HeartHandshake,
  Lock,
  MapPin,
  Receipt,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const trustPoints = [
  { icon: ShieldCheck, label: "Bar Council verified" },
  { icon: Lock, label: "End-to-end encrypted" },
  { icon: Clock, label: "Same-day consultations" },
];

const quickPicks = [
  { icon: Building2, label: "Property" },
  { icon: HeartHandshake, label: "Family" },
  { icon: Receipt, label: "Tax & GST" },
  { icon: Briefcase, label: "Corporate" },
  { icon: Gavel, label: "Criminal" },
  { icon: Scale, label: "Civil" },
];

const popularSearches = [
  "Property dispute",
  "GST notice",
  "Divorce",
  "Startup contracts",
  "Cheque bounce",
  "Rent agreement",
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-80"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 25%, rgba(191,9,47,0.10), transparent 45%), radial-gradient(circle at 85% 15%, rgba(19,36,64,0.06), transparent 55%), radial-gradient(circle at 60% 110%, rgba(191,9,47,0.08), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #132440 1px, transparent 1px), linear-gradient(to bottom, #132440 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 0%, black 55%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-40 -left-32 -z-10 size-96 rounded-full bg-brand-primary/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-40 -bottom-32 -z-10 size-[28rem] rounded-full bg-brand-primary/10 blur-3xl"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
          <Sparkles className="size-3.5 text-brand-primary" />
          10,000+ verified lawyers across India
        </span>

        <h1 className="mt-6 text-5xl leading-[1.05] font-semibold tracking-tight text-balance text-brand-secondary sm:text-6xl lg:text-7xl">
          Legal help,{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-br from-brand-primary via-brand-primary to-rose-500 bg-clip-text text-transparent">
              on demand.
            </span>
            <svg
              aria-hidden
              viewBox="0 0 320 16"
              className="absolute -bottom-2 left-0 w-full text-brand-primary/70"
              preserveAspectRatio="none"
            >
              <path
                d="M2 12 Q 80 2 160 8 T 318 6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-7 max-w-xl text-lg text-muted-foreground">
          Find the right lawyer in minutes. Verified, transparent, and
          confidential — every time.
        </p>

        <div className="relative mt-12 w-full max-w-3xl">
          <div
            aria-hidden
            className="absolute -inset-px rounded-[1.25rem] bg-gradient-to-br from-brand-primary/40 via-rose-300/30 to-brand-primary/15 blur-lg"
          />
          <div className="relative rounded-2xl border border-border bg-background p-2 shadow-2xl shadow-brand-secondary/10 md:p-2.5">
            <div className="grid gap-1.5 md:grid-cols-[1fr_auto_auto] md:items-stretch md:gap-1.5">
              <label className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-left transition-colors focus-within:bg-muted/60 hover:bg-muted/40">
                <Search className="size-5 shrink-0 text-brand-primary" />
                <input
                  type="text"
                  placeholder="Describe your legal issue or pick from below"
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </label>

              <button
                type="button"
                className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-left text-foreground transition-colors hover:bg-muted/60 md:border-l md:border-border md:pl-4"
              >
                <MapPin className="size-4 shrink-0 text-brand-primary" />
                <span className="flex flex-col leading-tight">
                  <span className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                    City
                  </span>
                  <span className="text-sm font-medium">Mumbai, MH</span>
                </span>
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>

              <Button size="lg" className="h-auto md:px-7 md:py-3.5">
                Find lawyers
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {quickPicks.map((pick) => (
            <button
              key={pick.label}
              type="button"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-card hover:shadow-md hover:shadow-brand-primary/10"
            >
              <pick.icon className="size-4 text-brand-primary" />
              {pick.label}
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
          <span>Popular:</span>
          {popularSearches.map((term, i) => (
            <span key={term} className="flex items-center gap-3">
              <button
                type="button"
                className="underline-offset-4 hover:text-brand-primary hover:underline"
              >
                {term}
              </button>
              {i < popularSearches.length - 1 && (
                <span className="text-border">·</span>
              )}
            </span>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {trustPoints.map((point) => (
              <div
                key={point.label}
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <point.icon className="size-3.5 text-brand-primary" />
                {point.label}
              </div>
            ))}
          </div>

          <span className="hidden h-8 w-px bg-border sm:block" />

          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <BadgeCheck className="size-3.5 text-brand-primary" />
            Verified by Bar Council of India
          </div>
        </div>
      </div>
    </section>
  );
}
