import {
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  Languages,
  MessageSquareText,
  Search,
  Star,
  Video,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const steps = [
  {
    number: "01",
    title: "Tell us your issue",
    description:
      "Describe your matter or pick a practice area. We match you with verified specialists in seconds.",
    visual: "search",
  },
  {
    number: "02",
    title: "Compare verified profiles",
    description:
      "Browse credentials, real reviews, and transparent fees — every advocate is Bar Council verified.",
    visual: "lawyer",
  },
  {
    number: "03",
    title: "Book a confidential slot",
    description:
      "Pick a same-day video, phone, or in-person consult. Pay only when you book.",
    visual: "slots",
  },
  {
    number: "04",
    title: "Get expert legal help",
    description:
      "Talk to your lawyer in your language. Chat, calls, and documents stay end-to-end encrypted.",
    visual: "chat",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="relative isolate overflow-hidden bg-muted/40 py-20 sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 10%, rgba(191,9,47,0.06), transparent 45%), radial-gradient(circle at 80% 90%, rgba(19,36,64,0.06), transparent 45%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-primary uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl lg:text-5xl">
              From search to consultation in under 5 minutes
            </h2>
          </div>
          <div className="flex items-center gap-2 self-end text-sm text-muted-foreground lg:justify-end">
            <Languages className="size-4 text-brand-primary" />
            Available in 12 Indian languages
          </div>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-xl hover:shadow-brand-secondary/5"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-primary/0 to-transparent transition-all duration-500 group-hover:via-brand-primary/70"
              />

              <div className="relative h-32 overflow-hidden rounded-xl border border-border bg-gradient-to-br from-muted/60 to-muted/20">
                <span
                  aria-hidden
                  className="absolute -right-6 -bottom-6 size-24 rounded-full bg-brand-primary/5 blur-2xl"
                />
                <Visual kind={step.visual} />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="font-mono text-sm font-semibold tabular-nums text-brand-primary">
                  STEP {step.number}
                </span>
                <span className="h-px flex-1 bg-border ml-3" />
              </div>

              <div className="mt-4 flex-1">
                <h3 className="text-lg font-semibold tracking-tight text-brand-secondary">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Visual({ kind }: { kind: string }) {
  switch (kind) {
    case "search":
      return (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="flex w-full max-w-[200px] items-center gap-2.5 rounded-xl border border-border bg-background px-3 py-2.5 shadow-sm">
            <Search className="size-4 shrink-0 text-brand-primary" />
            <span className="flex-1 truncate text-xs font-medium text-foreground">
              Property dispute
            </span>
            <span className="h-3.5 w-px animate-pulse bg-foreground" />
          </div>
        </div>
      );

    case "lawyer":
      return (
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="w-full max-w-[220px] rounded-xl border border-border bg-background p-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <Avatar size="sm">
                <AvatarFallback className="bg-brand-secondary text-[9px] text-primary-foreground">
                  RK
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col leading-tight">
                <div className="flex items-center gap-1">
                  <span className="truncate text-xs font-semibold text-brand-secondary">
                    Adv. R. Khanna
                  </span>
                  <BadgeCheck className="size-3 text-brand-primary" />
                </div>
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Star className="size-2.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-foreground">4.9</span>
                  <span>· 18 yrs</span>
                </span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-md bg-muted/60 px-2 py-1">
              <span className="text-[10px] text-muted-foreground">
                Property law
              </span>
              <span className="text-[10px] font-semibold text-brand-secondary">
                from ₹500
              </span>
            </div>
          </div>
        </div>
      );

    case "slots":
      return (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
          <div className="flex items-center gap-1.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
            <CalendarCheck className="size-3 text-brand-primary" />
            Today's slots
          </div>
          <div className="flex gap-1.5">
            {[
              { time: "10 AM", state: "free" },
              { time: "1 PM", state: "taken" },
              { time: "4 PM", state: "selected" },
              { time: "7 PM", state: "free" },
            ].map((slot) => (
              <span
                key={slot.time}
                className={
                  slot.state === "selected"
                    ? "rounded-md bg-brand-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground shadow"
                    : slot.state === "taken"
                      ? "rounded-md border border-border bg-muted px-2 py-1 text-[10px] font-medium text-muted-foreground line-through"
                      : "rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium text-foreground"
                }
              >
                {slot.time}
              </span>
            ))}
          </div>
        </div>
      );

    case "chat":
      return (
        <div className="absolute inset-0 flex flex-col justify-center gap-1.5 p-4">
          <div className="max-w-[70%] rounded-2xl rounded-bl-sm bg-background px-3 py-1.5 text-[10px] font-medium text-foreground shadow-sm">
            Hi, I need help with my lease.
          </div>
          <div className="ml-auto max-w-[70%] rounded-2xl rounded-br-sm bg-brand-primary px-3 py-1.5 text-[10px] font-medium text-primary-foreground shadow-sm">
            Sure — let's hop on a call.
          </div>
          <div className="mt-1 flex items-center gap-1.5 self-start rounded-full border border-border bg-background px-2 py-0.5 shadow-sm">
            <Video className="size-3 text-brand-primary" />
            <span className="text-[10px] font-medium">Video starting…</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
