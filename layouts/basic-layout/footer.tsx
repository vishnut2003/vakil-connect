import Link from "next/link";
import {
  Apple,
  Globe,
  Languages,
  Lock,
  MapPin,
  Play,
  Scale,
  ShieldCheck,
} from "lucide-react";

const utilityLinks = [
  { label: "Help", href: "/help" },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Press", href: "/press" },
  { label: "Blog", href: "/blog" },
  { label: "Become a Lawyer", href: "/lawyers/join" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Accessibility", href: "/accessibility" },
];

const socials = [
  { label: "X", icon: XIcon, href: "https://x.com" },
  { label: "Instagram", icon: InstagramIcon, href: "https://instagram.com" },
  { label: "LinkedIn", icon: LinkedinIcon, href: "https://linkedin.com" },
  { label: "Facebook", icon: FacebookIcon, href: "https://facebook.com" },
  { label: "YouTube", icon: YoutubeIcon, href: "https://youtube.com" },
];

export function Footer() {
  return (
    <footer className="bg-brand-secondary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-primary text-primary-foreground">
              <Scale className="size-6" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-semibold tracking-tight">
                vakil<span className="text-brand-primary">.</span>
              </span>
              <span className="text-xs text-primary-foreground/60">
                Legal help, on demand.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AppBadge
              icon={<Apple className="size-6" />}
              caption="Download on the"
              store="App Store"
            />
            <AppBadge
              icon={<Play className="size-5 fill-current" />}
              caption="Get it on"
              store="Google Play"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <TrustItem
            icon={<ShieldCheck className="size-4 text-brand-primary" />}
            label="Verified lawyers"
          />
          <TrustItem
            icon={<Lock className="size-4 text-brand-primary" />}
            label="End-to-end encrypted"
          />
          <TrustItem
            icon={<Globe className="size-4 text-brand-primary" />}
            label="Available in 30+ cities"
          />
          <TrustItem
            icon={<ShieldCheck className="size-4 text-brand-primary" />}
            label="Bar Council registered"
          />
        </div>

        <hr className="my-8 border-primary-foreground/10" />

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {utilityLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-brand-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-4 border-t border-primary-foreground/10 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 px-3 py-1.5 text-xs font-medium text-primary-foreground/80 transition-colors hover:border-brand-primary hover:text-primary-foreground"
            >
              <Languages className="size-3.5" />
              English
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/20 px-3 py-1.5 text-xs font-medium text-primary-foreground/80 transition-colors hover:border-brand-primary hover:text-primary-foreground"
            >
              <MapPin className="size-3.5" />
              India · Mumbai
            </button>
          </div>

          <div className="flex items-center gap-1">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full text-primary-foreground/70 transition-colors hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Vakil Connect Technologies Pvt. Ltd.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-primary-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function AppBadge({
  icon,
  caption,
  store,
}: {
  icon: React.ReactNode;
  caption: string;
  store: string;
}) {
  return (
    <button
      type="button"
      className="flex items-center gap-2.5 rounded-xl border border-primary-foreground/20 bg-primary-foreground/5 px-4 py-2 text-left transition-colors hover:border-primary-foreground/40 hover:bg-primary-foreground/10"
    >
      <span className="text-primary-foreground">{icon}</span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] tracking-wide text-primary-foreground/70 uppercase">
          {caption}
        </span>
        <span className="text-sm font-semibold tracking-tight">{store}</span>
      </span>
    </button>
  );
}

function TrustItem({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs text-primary-foreground/80">
      {icon}
      <span>{label}</span>
    </div>
  );
}

type BrandIconProps = React.SVGProps<SVGSVGElement>;

function XIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  );
}

function InstagramIcon(props: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedinIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.452 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.356V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.602 0 4.266 2.37 4.266 5.455v6.288ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124Zm1.777 13.019H3.56V9h3.554v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

function FacebookIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.017 1.79-4.682 4.533-4.682 1.313 0 2.686.235 2.686.235v2.965h-1.514c-1.49 0-1.955.93-1.955 1.886v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
    </svg>
  );
}

function YoutubeIcon(props: BrandIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}
