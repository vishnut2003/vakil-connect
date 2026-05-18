import { Quote, Star } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote:
      "Booked a property lawyer on a Sunday evening and had my consultation done before Monday lunch. The lawyer explained my options in plain Hindi — saved me weeks of back-and-forth.",
    name: "Anand K.",
    role: "Property buyer · Mumbai",
    initials: "AK",
    rating: 5,
  },
  {
    quote:
      "I was nervous about my divorce proceedings. The advocate Vakil Connect matched me with was empathetic, transparent about fees, and walked me through every step.",
    name: "Meera R.",
    role: "Verified client · Bengaluru",
    initials: "MR",
    rating: 5,
  },
  {
    quote:
      "As a founder, I needed startup contracts reviewed fast. Got three quotes within an hour and signed an NDA the same day. Easier than booking a cab.",
    name: "Kabir S.",
    role: "Co-founder · Delhi",
    initials: "KS",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-wide text-brand-primary uppercase">
            Loved across India
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance text-brand-secondary sm:text-4xl">
            What our clients say
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            More than 50,000 consultations delivered. Here's a fraction of the
            stories.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative flex flex-col gap-5 rounded-2xl border border-border bg-card p-6"
            >
              <Quote
                aria-hidden
                className="absolute top-5 right-5 size-8 text-brand-primary/10"
              />
              <div className="flex items-center gap-1 text-brand-primary">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-sm leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                <Avatar>
                  <AvatarFallback className="bg-brand-secondary text-primary-foreground">
                    {t.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-brand-secondary">
                    {t.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {t.role}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
