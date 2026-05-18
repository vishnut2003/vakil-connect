import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Gavel,
  HeartHandshake,
  Receipt,
  Scale,
  ShieldAlert,
  ShoppingBag,
  Smartphone,
  Users,
} from "lucide-react";

type Area = {
  icon: React.ComponentType<{ className?: string }>;
  name: string;
  examples: string;
  count: string;
  feeFrom: string;
  badge?: string;
  href: string;
};

const areas: Area[] = [
  {
    icon: Building2,
    name: "Property & Real Estate",
    examples: "Disputes, buying & selling, tenancy, RERA",
    count: "1,840",
    feeFrom: "₹500",
    badge: "Most searched",
    href: "/lawyers?area=property",
  },
  {
    icon: HeartHandshake,
    name: "Family & Divorce",
    examples: "Divorce, custody, maintenance, succession",
    count: "2,210",
    feeFrom: "₹600",
    href: "/lawyers?area=family",
  },
  {
    icon: Receipt,
    name: "Tax & GST",
    examples: "Notices, assessments, refunds, appeals",
    count: "1,120",
    feeFrom: "₹800",
    href: "/lawyers?area=tax",
  },
  {
    icon: Briefcase,
    name: "Corporate & Startup",
    examples: "Incorporation, contracts, ESOPs, IP",
    count: "1,560",
    feeFrom: "₹1,000",
    badge: "Fast growing",
    href: "/lawyers?area=corporate",
  },
  {
    icon: Gavel,
    name: "Criminal Defense",
    examples: "Bail, FIR, trial, white-collar",
    count: "1,330",
    feeFrom: "₹900",
    href: "/lawyers?area=criminal",
  },
  {
    icon: Scale,
    name: "Civil Litigation",
    examples: "Money recovery, injunctions, appeals",
    count: "1,470",
    feeFrom: "₹700",
    href: "/lawyers?area=civil",
  },
  {
    icon: ShieldAlert,
    name: "Labour & Employment",
    examples: "Terminations, PF/ESI, harassment, contracts",
    count: "820",
    feeFrom: "₹600",
    href: "/lawyers?area=labour",
  },
  {
    icon: Smartphone,
    name: "Cyber & Tech",
    examples: "Online fraud, data privacy, defamation",
    count: "610",
    feeFrom: "₹800",
    badge: "New",
    href: "/lawyers?area=cyber",
  },
  {
    icon: ShoppingBag,
    name: "Consumer Disputes",
    examples: "Refunds, deficiency in service, e‑commerce",
    count: "740",
    feeFrom: "₹500",
    href: "/lawyers?area=consumer",
  },
];

export function PracticeAreas() {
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
              Practice areas
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl lg:text-5xl">
              Specialists for every area of Indian law
            </h2>
          </div>
          <div className="flex items-start justify-between gap-4 lg:flex-col lg:items-end lg:justify-end">
            <p className="max-w-sm text-sm text-muted-foreground">
              Pick a category to see verified advocates with transparent fees,
              real reviews, and same-day availability.
            </p>
            <Link
              href="/practice-areas"
              className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-primary"
            >
              Browse all 25 areas
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <PracticeAreaCard key={area.name} area={area} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticeAreaCard({ area }: { area: Area }) {
  return (
    <Link
      href={area.href}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-secondary/5"
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/0 to-transparent transition-all duration-300 group-hover:via-brand-primary/60"
      />
      <span
        aria-hidden
        className="absolute -top-16 -right-16 size-40 rounded-full bg-brand-primary/0 blur-3xl transition-colors duration-500 group-hover:bg-brand-primary/10"
      />

      <div className="flex items-start justify-between">
        <span className="relative flex size-12 items-center justify-center rounded-xl bg-brand-primary/8 text-brand-primary transition-all duration-300 group-hover:bg-brand-primary group-hover:text-primary-foreground group-hover:shadow-lg group-hover:shadow-brand-primary/30">
          <area.icon className="size-5" />
        </span>
        {area.badge && (
          <span className="rounded-full border border-brand-primary/20 bg-brand-primary/8 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-brand-primary uppercase">
            {area.badge}
          </span>
        )}
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold tracking-tight text-brand-secondary">
          {area.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {area.examples}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Users className="size-3.5" />
          <span className="font-semibold tabular-nums text-foreground">
            {area.count}
          </span>
          lawyers
        </span>
        <span className="flex items-center gap-1 text-muted-foreground">
          from{" "}
          <span className="font-semibold tabular-nums text-brand-secondary">
            {area.feeFrom}
          </span>
          <ArrowUpRight className="ml-1 size-3.5 text-brand-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
