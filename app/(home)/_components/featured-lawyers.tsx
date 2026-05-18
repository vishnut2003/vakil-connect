import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarCheck,
  Clock,
  Gavel,
  HeartHandshake,
  Languages,
  MapPin,
  Receipt,
  Star,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type Lawyer = {
  initials: string;
  name: string;
  specialty: string;
  specialtyIcon: React.ComponentType<{ className?: string }>;
  city: string;
  rating: number;
  reviews: number;
  years: number;
  cases: string;
  responseTime: string;
  languages: string[];
  nextSlot: string;
  fee: string;
  badge: string;
};

const lawyers: Lawyer[] = [
  {
    initials: "RK",
    name: "Adv. Rajesh Khanna",
    specialty: "Property & Real Estate",
    specialtyIcon: Building2,
    city: "Mumbai",
    rating: 4.9,
    reviews: 214,
    years: 18,
    cases: "320+",
    responseTime: "< 1 hr",
    languages: ["English", "Hindi", "Marathi"],
    nextSlot: "Today, 4:00 PM",
    fee: "₹2,500",
    badge: "Top rated",
  },
  {
    initials: "PS",
    name: "Adv. Priya Sharma",
    specialty: "Family & Divorce",
    specialtyIcon: HeartHandshake,
    city: "Delhi",
    rating: 4.8,
    reviews: 187,
    years: 12,
    cases: "210+",
    responseTime: "< 2 hrs",
    languages: ["English", "Hindi"],
    nextSlot: "Today, 6:30 PM",
    fee: "₹1,800",
    badge: "Fast response",
  },
  {
    initials: "AM",
    name: "Adv. Arun Mehta",
    specialty: "Tax & Corporate",
    specialtyIcon: Receipt,
    city: "Bengaluru",
    rating: 4.9,
    reviews: 156,
    years: 15,
    cases: "260+",
    responseTime: "< 3 hrs",
    languages: ["English", "Hindi", "Kannada"],
    nextSlot: "Tomorrow, 11:00 AM",
    fee: "₹3,200",
    badge: "Top earner",
  },
  {
    initials: "NR",
    name: "Adv. Nisha Reddy",
    specialty: "Criminal Defense",
    specialtyIcon: Gavel,
    city: "Hyderabad",
    rating: 4.7,
    reviews: 132,
    years: 10,
    cases: "180+",
    responseTime: "< 1 hr",
    languages: ["English", "Hindi", "Telugu"],
    nextSlot: "Today, 7:15 PM",
    fee: "₹2,200",
    badge: "Rising star",
  },
];

export function FeaturedLawyers() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(191,9,47,0.05), transparent 45%), radial-gradient(circle at 0% 100%, rgba(19,36,64,0.05), transparent 45%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-primary uppercase">
              Top advocates
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl lg:text-5xl">
              The most trusted lawyers, hand-picked
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <p className="max-w-sm text-sm text-muted-foreground lg:text-right">
              Highest-rated, fastest-responding advocates in your city.
              Reviewed monthly by our editorial team.
            </p>
            <Link
              href="/lawyers"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary"
            >
              See all lawyers
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {lawyers.map((lawyer) => (
            <LawyerCard key={lawyer.name} lawyer={lawyer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LawyerCard({ lawyer }: { lawyer: Lawyer }) {
  const SpecialtyIcon = lawyer.specialtyIcon;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-2xl hover:shadow-brand-secondary/10">
      <div className="relative h-24 overflow-hidden bg-gradient-to-br from-brand-secondary via-brand-secondary to-brand-secondary/85">
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 50%, rgba(191,9,47,0.45), transparent 55%), radial-gradient(circle at 20% 0%, rgba(255,255,255,0.1), transparent 50%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <SpecialtyIcon
          aria-hidden
          className="absolute -right-3 -bottom-3 size-24 text-primary-foreground/10"
        />
        <span className="absolute top-3 left-4 inline-flex items-center gap-1 rounded-full bg-primary-foreground/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground uppercase backdrop-blur">
          {lawyer.badge}
        </span>
      </div>

      <div className="-mt-10 flex flex-col px-5 pb-5">
        <div className="relative w-fit">
          <div
            aria-hidden
            className="absolute -inset-1 rounded-full bg-gradient-to-br from-brand-primary/40 via-brand-primary/10 to-transparent blur-md"
          />
          <div className="relative flex size-20 items-center justify-center rounded-full bg-background ring-4 ring-card shadow-lg shadow-brand-secondary/15">
            <span className="text-2xl font-bold tracking-tight text-brand-secondary">
              {lawyer.initials}
            </span>
          </div>
          <span className="absolute right-0.5 bottom-0.5 z-10 flex size-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-card">
            <BadgeCheck className="size-3" />
          </span>
        </div>

        <div className="mt-4">
          <h3 className="text-base font-semibold tracking-tight text-brand-secondary">
            {lawyer.name}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <SpecialtyIcon className="size-3.5 text-brand-primary" />
            {lawyer.specialty}
          </p>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-3.5 ${
                  i < Math.floor(lawyer.rating)
                    ? "fill-current"
                    : "fill-current opacity-25"
                }`}
              />
            ))}
          </div>
          <span className="text-sm font-semibold tabular-nums text-foreground">
            {lawyer.rating}
          </span>
          <span className="text-xs text-muted-foreground">
            ({lawyer.reviews})
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1.5">
          <Pill icon={MapPin} label={lawyer.city} />
          <Pill icon={Briefcase} label={`${lawyer.years} yrs`} />
          <Pill icon={Clock} label={lawyer.responseTime} />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Languages className="size-3.5 text-brand-primary" />
          <span className="truncate">{lawyer.languages.join(" · ")}</span>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div className="leading-tight">
            <p className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
              <CalendarCheck className="size-3 text-brand-primary" />
              {lawyer.nextSlot}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-brand-secondary">
              {lawyer.fee}
              <span className="text-xs font-normal text-muted-foreground">
                {" "}
                / consult
              </span>
            </p>
          </div>
          <Button size="sm" className="shrink-0">
            Book
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </article>
  );
}

function Pill({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <span className="flex items-center justify-center gap-1 rounded-md border border-border bg-muted/40 px-1.5 py-1 text-[11px] font-medium text-muted-foreground">
      <Icon className="size-3 text-brand-primary" />
      <span className="truncate">{label}</span>
    </span>
  );
}
