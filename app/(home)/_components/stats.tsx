import {
  ArrowUpRight,
  MapPin,
  MessageSquareText,
  ScrollText,
  Star,
} from "lucide-react";

const stats = [
  {
    icon: ScrollText,
    value: "10,000+",
    label: "Bar Council verified lawyers",
    sub: "+412 onboarded this month",
    trend: "+18% YoY",
    visual: "sparkline" as const,
  },
  {
    icon: MessageSquareText,
    value: "50,000+",
    label: "Confidential consultations",
    sub: "1,240 happening right now",
    trend: "Live",
    visual: "pulse" as const,
  },
  {
    icon: MapPin,
    value: "30",
    suffix: "+",
    label: "Cities across India",
    sub: "12 new in 2024 · all metros",
    trend: "All 28 states",
    visual: "dots" as const,
  },
  {
    icon: Star,
    value: "4.8",
    suffix: "/5",
    label: "Average client rating",
    sub: "From 50,000+ verified reviews",
    trend: "94% recommend",
    visual: "stars" as const,
  },
];

export function Stats() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 0%, rgba(191,9,47,0.05), transparent 40%), radial-gradient(circle at 100% 100%, rgba(19,36,64,0.05), transparent 40%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-primary uppercase">
              By the numbers
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl lg:text-5xl">
              A quiet, growing record of trust
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Every advocate vetted, every consultation tracked. Real numbers,
            updated as they happen.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <article
              key={stat.label}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-secondary/5"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-primary/0 to-transparent transition-all duration-500 group-hover:via-brand-primary/70"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-brand-primary/[0.04] blur-2xl transition-opacity group-hover:bg-brand-primary/[0.08]"
              />

              <div className="flex items-start justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-brand-primary/8 text-brand-primary ring-1 ring-brand-primary/10 transition-all group-hover:bg-brand-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-brand-primary/30">
                  <stat.icon className="size-5" />
                </span>
                <span className="font-mono text-[10px] tracking-wider text-muted-foreground/70">
                  / 0{i + 1}
                </span>
              </div>

              <div className="mt-7">
                <p className="flex items-baseline gap-1 leading-none">
                  <span className="text-5xl font-semibold tracking-tight tabular-nums text-brand-secondary sm:text-[3.5rem]">
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="text-2xl font-semibold tabular-nums text-muted-foreground/60">
                      {stat.suffix}
                    </span>
                  )}
                </p>
                <p className="mt-3 text-sm font-medium text-foreground">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stat.sub}
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-4">
                <Visual kind={stat.visual} trend={stat.trend} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Visual({
  kind,
  trend,
}: {
  kind: "sparkline" | "pulse" | "dots" | "stars";
  trend: string;
}) {
  if (kind === "sparkline") {
    return (
      <div className="flex items-end justify-between gap-3">
        <div className="flex-1">
          <svg
            viewBox="0 0 120 32"
            className="h-8 w-full text-brand-primary"
            preserveAspectRatio="none"
            aria-hidden
          >
            <defs>
              <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 28 L15 24 L30 25 L45 18 L60 19 L75 12 L90 14 L105 6 L120 4 L120 32 L0 32 Z"
              fill="url(#spark-grad)"
            />
            <path
              d="M0 28 L15 24 L30 25 L45 18 L60 19 L75 12 L90 14 L105 6 L120 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary">
          <ArrowUpRight className="size-3.5" />
          {trend}
        </span>
      </div>
    );
  }

  if (kind === "pulse") {
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative size-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="font-mono text-xs font-medium tracking-wide text-foreground">
            1,240 active
          </span>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-700 uppercase">
          {trend}
        </span>
      </div>
    );
  }

  if (kind === "dots") {
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="grid grid-cols-10 gap-[3px]">
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              className={
                i < 30
                  ? "size-1.5 rounded-full bg-brand-primary"
                  : "size-1.5 rounded-full bg-muted"
              }
            />
          ))}
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {trend}
        </span>
      </div>
    );
  }

  if (kind === "stars") {
    const rating = 4.8;
    return (
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => {
            const fill =
              i < Math.floor(rating)
                ? "fill-amber-400 text-amber-400"
                : i < rating
                  ? "fill-amber-400/50 text-amber-400"
                  : "fill-muted text-muted-foreground/30";
            return <Star key={i} className={`size-3.5 ${fill}`} />;
          })}
        </div>
        <span className="text-xs font-medium text-muted-foreground">
          {trend}
        </span>
      </div>
    );
  }

  return null;
}
