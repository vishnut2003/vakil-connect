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

      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-sm backdrop-blur sm:px-3 sm:text-xs">
          <Sparkles className="size-3.5 text-brand-primary" />
          <span className="hidden xs:inline">10,000+ verified lawyers across India</span>
          <span className="xs:hidden">10,000+ verified lawyers</span>
        </span>

        <h1 className="mt-5 text-[2.25rem] leading-[1.1] font-semibold tracking-tight text-balance text-brand-secondary sm:mt-6 sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-7xl">
          Legal help,{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-br from-brand-primary via-brand-primary to-rose-500 bg-clip-text text-transparent">
              on demand.
            </span>
            <svg
              aria-hidden
              viewBox="0 0 320 16"
              className="absolute -bottom-1.5 left-0 w-full text-brand-primary/70 sm:-bottom-2"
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

        <p className="mt-5 max-w-xl text-base text-muted-foreground sm:mt-7 sm:text-lg">
          Find the right lawyer in minutes. Verified, transparent, and
          confidential — every time.
        </p>

        <div className="relative mt-9 w-full max-w-3xl sm:mt-12">
          <div
            aria-hidden
            className="absolute -inset-px rounded-[1.25rem] bg-gradient-to-br from-brand-primary/40 via-rose-300/30 to-brand-primary/15 blur-lg"
          />
          <div className="relative rounded-2xl border border-border bg-background p-1.5 shadow-2xl shadow-brand-secondary/10 sm:p-2 md:p-2.5">
            <div className="grid gap-1 sm:gap-1.5 md:grid-cols-[1fr_auto_auto] md:items-stretch md:gap-1.5">
              <label className="group flex items-center gap-2.5 rounded-xl px-3 py-3 text-left transition-colors focus-within:bg-muted/60 hover:bg-muted/40 sm:gap-3 sm:px-4 sm:py-3.5">
                <Search className="size-4 shrink-0 text-brand-primary sm:size-5" />
                <input
                  type="text"
                  placeholder="What's your legal issue?"
                  className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-base"
                />
              </label>

              <button
                type="button"
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-foreground transition-colors hover:bg-muted/60 sm:gap-2.5 sm:px-4 sm:py-3 md:border-l md:border-border md:pl-4"
              >
                <MapPin className="size-4 shrink-0 text-brand-primary" />
                <span className="flex flex-1 flex-col leading-tight">
                  <span className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                    City
                  </span>
                  <span className="text-sm font-medium">Mumbai, MH</span>
                </span>
                <ChevronDown className="size-4 text-muted-foreground" />
              </button>

              <Button
                size="lg"
                className="w-full md:h-auto md:w-auto md:px-7 md:py-3.5"
              >
                <Search className="md:hidden" />
                Find lawyers
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:mt-6 sm:gap-2">
          {quickPicks.map((pick) => (
            <button
              key={pick.label}
              type="button"
              className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-card hover:shadow-md hover:shadow-brand-primary/10 sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
            >
              <pick.icon className="size-3.5 text-brand-primary sm:size-4" />
              {pick.label}
            </button>
          ))}
        </div>

        <div className="mt-4 hidden flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground sm:mt-5 sm:flex">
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

        <div className="mt-10 flex flex-col items-center gap-3 sm:mt-14 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-4">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5">
            {trustPoints.map((point) => (
              <div
                key={point.label}
                className="flex items-center gap-1.5 text-[11px] text-muted-foreground sm:text-xs"
              >
                <point.icon className="size-3.5 text-brand-primary" />
                {point.label}
              </div>
            ))}
          </div>

          <span className="hidden h-8 w-px bg-border sm:block" />

          <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground sm:text-xs">
            <BadgeCheck className="size-3.5 text-brand-primary" />
            Verified by Bar Council of India
          </div>
        </div>
      </div>
    </section>
  );
}
