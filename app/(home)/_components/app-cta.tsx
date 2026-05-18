import {
  Apple,
  Bell,
  CheckCircle2,
  MessageSquareText,
  Play,
  QrCode,
  Smartphone,
} from "lucide-react";

const perks = [
  "Track your case status live",
  "Chat with your lawyer anytime",
  "Real-time hearing reminders",
  "Document vault, secure & shared",
];

export function AppCta() {
  return (
    <section className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-secondary px-6 py-12 text-primary-foreground sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 90% 10%, rgba(191,9,47,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(255,255,255,0.06), transparent 50%)",
            }}
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3 py-1 text-xs font-medium">
                <Smartphone className="size-3.5 text-brand-primary" />
                Vakil Connect mobile
              </span>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                The full experience lives in the app
              </h2>
              <p className="mt-4 max-w-lg text-primary-foreground/75">
                Push notifications, document scanning, voice calls, and a built-in
                AI assistant that helps you understand legal jargon — all in your
                pocket.
              </p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-sm text-primary-foreground/85"
                  >
                    <CheckCircle2 className="size-4 text-brand-primary" />
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#"
                  className="flex items-center gap-2.5 rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2.5 transition-colors hover:bg-primary-foreground/10"
                >
                  <Apple className="size-6" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-[10px] tracking-wide text-primary-foreground/70 uppercase">
                      Download on the
                    </span>
                    <span className="text-sm font-semibold tracking-tight">
                      App Store
                    </span>
                  </span>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2.5 rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2.5 transition-colors hover:bg-primary-foreground/10"
                >
                  <Play className="size-5 fill-current" />
                  <span className="flex flex-col leading-tight">
                    <span className="text-[10px] tracking-wide text-primary-foreground/70 uppercase">
                      Get it on
                    </span>
                    <span className="text-sm font-semibold tracking-tight">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="mx-auto flex max-w-md flex-col gap-4">
                <div className="flex items-center gap-3 rounded-2xl border border-primary-foreground/10 bg-background/95 p-4 text-foreground shadow-xl shadow-black/30">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                    <Bell className="size-4" />
                  </span>
                  <div className="flex-1 leading-tight">
                    <p className="text-xs text-muted-foreground">
                      Hearing reminder · 2 hours away
                    </p>
                    <p className="text-sm font-medium">
                      District Court · Mumbai, Hall 4
                    </p>
                  </div>
                </div>
                <div className="ml-10 flex items-center gap-3 rounded-2xl border border-primary-foreground/10 bg-background/95 p-4 text-foreground shadow-xl shadow-black/30">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <MessageSquareText className="size-4" />
                  </span>
                  <div className="flex-1 leading-tight">
                    <p className="text-xs text-muted-foreground">
                      Adv. Khanna sent a document
                    </p>
                    <p className="text-sm font-medium">
                      Sale Agreement · Draft v2
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 rounded-2xl border border-primary-foreground/10 bg-background/95 p-4 text-foreground shadow-xl shadow-black/30">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-secondary text-primary-foreground">
                    <QrCode className="size-6" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      Scan to download
                    </p>
                    <p className="text-sm font-medium">
                      vakil.app · iOS &amp; Android
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
