import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const lawyerPerks = [
  {
    icon: TrendingUp,
    title: "Grow your practice",
    description:
      "Get matched with qualified clients in your practice area and city.",
  },
  {
    icon: Calendar,
    title: "You control your calendar",
    description:
      "Set your own availability, consultation fees, and modes — video or in-person.",
  },
  {
    icon: Wallet,
    title: "Paid same-day",
    description:
      "Secure payments at the time of booking. Withdraw to your bank instantly.",
  },
];

export function BecomeALawyer() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-border bg-card p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-brand-primary uppercase">
              <BadgeCheck className="size-3.5" />
              For lawyers
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl">
              Join 10,000+ advocates growing on Vakil Connect
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Build a steady stream of qualified clients, manage your practice
              from one place, and get paid faster — all on your terms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/lawyers/join">
                  Apply to join
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/lawyers/learn-more">How it works</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-7 lg:grid-cols-3">
            {lawyerPerks.map((perk) => (
              <div
                key={perk.title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-5"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-primary text-primary-foreground">
                  <perk.icon className="size-5" />
                </span>
                <h3 className="text-base font-semibold text-brand-secondary">
                  {perk.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
