import {
  BadgeCheck,
  Clock4,
  Languages,
  Lock,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

export function WhyUs() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-secondary py-20 text-primary-foreground sm:py-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 25%, rgba(191,9,47,0.25), transparent 50%), radial-gradient(circle at 15% 75%, rgba(255,255,255,0.05), transparent 50%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 0%, black 60%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-3 lg:gap-10">
          <div className="lg:col-span-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1 text-[11px] font-medium tracking-[0.15em] text-primary-foreground/85 uppercase backdrop-blur">
              <Sparkles className="size-3 text-brand-primary" />
              Why Vakil Connect
            </span>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Built for trust, designed for speed
            </h2>
          </div>
          <p className="max-w-sm text-base text-primary-foreground/70 lg:text-right">
            Six commitments that make us the most trusted way to find legal
            help in India.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(0,_auto)] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          <FeatureCard
            className="lg:col-span-7 lg:row-span-2"
            tone="featured"
            icon={ShieldCheck}
            number="01"
            title="Bar Council verified"
            description="Every advocate's credentials, enrollment, and disciplinary record are manually vetted before they're allowed to take a single client on our platform."
          >
            <VerificationVisual />
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-5"
            icon={Lock}
            number="02"
            title="End-to-end encrypted"
            description="Conversations, documents and case details stay encrypted on your device. We never read them — neither can anyone else."
          >
            <EncryptionVisual />
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-5"
            icon={Wallet}
            number="03"
            title="Transparent pricing"
            description="See exact consultation fees and itemised costs up front. No hidden charges, no surprise bills, ever."
          >
            <PricingVisual />
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-4"
            icon={RefreshCcw}
            number="04"
            title="Refund guarantee"
            description="Not satisfied with your consultation? Get a full refund within 24 hours — no questions, no friction."
          />

          <FeatureCard
            className="lg:col-span-4"
            icon={Languages}
            number="05"
            title="12 Indian languages"
            description="Talk to advocates in your mother tongue — Hindi, Marathi, Tamil, Telugu, Bengali, and more."
          >
            <LanguagesVisual />
          </FeatureCard>

          <FeatureCard
            className="lg:col-span-4"
            icon={Clock4}
            number="06"
            title="Same-day slots"
            description="Need help today? Most consultations are scheduled within hours, not days — including weekends."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  number,
  title,
  description,
  className = "",
  tone = "default",
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  number: string;
  title: string;
  description: string;
  className?: string;
  tone?: "default" | "featured";
  children?: React.ReactNode;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/30 hover:bg-primary-foreground/[0.06] sm:p-7 ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-primary/0 to-transparent transition-all duration-500 group-hover:via-brand-primary/70"
      />
      <span
        aria-hidden
        className={
          tone === "featured"
            ? "pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-brand-primary/10 blur-3xl"
            : "pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-brand-primary/[0.04] blur-2xl transition-opacity group-hover:bg-brand-primary/[0.08]"
        }
      />

      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-xl bg-brand-primary/15 text-brand-primary ring-1 ring-brand-primary/20 transition-all group-hover:bg-brand-primary group-hover:text-primary-foreground">
          <Icon className="size-5" />
        </span>
        <span className="font-mono text-[10px] tracking-wider text-primary-foreground/40">
          / {number}
        </span>
      </div>

      <h3
        className={`mt-5 font-semibold tracking-tight ${
          tone === "featured" ? "text-2xl sm:text-3xl" : "text-lg"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 leading-relaxed text-primary-foreground/65 ${
          tone === "featured" ? "max-w-md text-base" : "text-sm"
        }`}
      >
        {description}
      </p>

      {children && <div className="relative mt-6 flex-1">{children}</div>}
    </article>
  );
}

function VerificationVisual() {
  return (
    <div className="relative flex h-full min-h-[180px] items-center justify-center">
      <div className="absolute inset-0 rounded-2xl border border-primary-foreground/10 bg-gradient-to-br from-primary-foreground/[0.04] to-transparent" />
      <div className="relative w-full max-w-sm rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-5 shadow-xl backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-[0.2em] text-primary-foreground/60 uppercase">
            Bar Council of India
          </span>
          <span className="flex size-8 items-center justify-center rounded-full bg-brand-primary text-primary-foreground">
            <BadgeCheck className="size-4" />
          </span>
        </div>
        <p className="mt-3 text-xs text-primary-foreground/50">Enrolment</p>
        <p className="font-mono text-sm font-semibold tracking-wider text-primary-foreground">
          MH/12345/2007
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-primary-foreground/[0.04] p-2">
            <p className="text-[10px] text-primary-foreground/50">Status</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-400">
              Active
            </p>
          </div>
          <div className="rounded-lg bg-primary-foreground/[0.04] p-2">
            <p className="text-[10px] text-primary-foreground/50">KYC</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-400">
              Verified
            </p>
          </div>
          <div className="rounded-lg bg-primary-foreground/[0.04] p-2">
            <p className="text-[10px] text-primary-foreground/50">Record</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-400">
              Clean
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function EncryptionVisual() {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
      {[
        "8f3a",
        "2c11",
        "9b4d",
        "7e02",
        "a6f8",
        "01c3",
        "5d29",
        "f0b7",
      ].map((chunk, i) => (
        <span
          key={i}
          className={
            i === 3
              ? "rounded-md bg-brand-primary/20 px-1.5 py-0.5 font-semibold text-brand-primary"
              : "rounded-md bg-primary-foreground/[0.06] px-1.5 py-0.5 text-primary-foreground/60"
          }
        >
          {chunk}
        </span>
      ))}
    </div>
  );
}

function PricingVisual() {
  const rows = [
    { label: "Consultation (45 min)", value: "₹2,500" },
    { label: "Document review", value: "₹500" },
    { label: "Platform fee", value: "₹0" },
  ];
  return (
    <div className="rounded-xl border border-primary-foreground/10 bg-primary-foreground/[0.04] p-4">
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={
            i < rows.length - 1
              ? "flex items-center justify-between border-b border-primary-foreground/10 py-2 text-xs"
              : "flex items-center justify-between py-2 text-xs"
          }
        >
          <span className="text-primary-foreground/60">{row.label}</span>
          <span className="font-semibold tabular-nums">{row.value}</span>
        </div>
      ))}
      <div className="mt-2 flex items-center justify-between rounded-md bg-brand-primary/15 px-3 py-2">
        <span className="text-xs font-semibold text-brand-primary">Total</span>
        <span className="text-sm font-semibold tabular-nums text-primary-foreground">
          ₹3,000
        </span>
      </div>
    </div>
  );
}

function LanguagesVisual() {
  const langs = ["हिन्दी", "मराठी", "தமிழ்", "తెలుగు", "বাংলা", "ગુજરાતી"];
  return (
    <div className="flex flex-wrap gap-1.5">
      {langs.map((lang, i) => (
        <span
          key={lang}
          className={
            i === 0
              ? "rounded-full border border-brand-primary/30 bg-brand-primary/15 px-2.5 py-1 text-[11px] font-medium text-primary-foreground"
              : "rounded-full border border-primary-foreground/10 bg-primary-foreground/[0.04] px-2.5 py-1 text-[11px] font-medium text-primary-foreground/70"
          }
        >
          {lang}
        </span>
      ))}
      <span className="rounded-full bg-primary-foreground/[0.04] px-2 py-1 text-[11px] text-primary-foreground/40">
        +6 more
      </span>
    </div>
  );
}
