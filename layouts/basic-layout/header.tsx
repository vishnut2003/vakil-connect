"use client";

import Link from "next/link";
import {
  Bell,
  Briefcase,
  CalendarClock,
  ChevronDown,
  CreditCard,
  HelpCircle,
  LifeBuoy,
  LogOut,
  MapPin,
  Menu,
  Scale,
  Search,
  Settings,
  Star,
  User,
  Video,
} from "lucide-react";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const cities = ["Mumbai, MH", "Delhi, DL", "Bengaluru, KA", "Hyderabad, TG", "Chennai, TN", "Pune, MH"];

const upcomingConsultations = [
  {
    lawyer: "Adv. Rajesh Khanna",
    specialty: "Property Law",
    initials: "RK",
    when: "Today",
    time: "4:00 PM",
    mode: "Video call",
    starting: "in 2h 14m",
  },
  {
    lawyer: "Adv. Priya Sharma",
    specialty: "Family Law",
    initials: "PS",
    when: "Tomorrow",
    time: "11:30 AM",
    mode: "In-person · Bandra office",
  },
  {
    lawyer: "Adv. Arun Mehta",
    specialty: "Tax & Corporate",
    initials: "AM",
    when: "Fri, 23 May",
    time: "6:15 PM",
    mode: "Video call",
  },
];

const nextConsultation = upcomingConsultations[0];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Vakil Connect home"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand-primary text-primary-foreground">
            <Scale className="size-5" />
          </span>
          <span className="hidden text-base font-semibold tracking-tight text-brand-secondary sm:inline">
            vakil<span className="text-brand-primary">.</span>
          </span>
        </Link>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hidden h-10 gap-1.5 px-3 text-sm font-medium md:inline-flex"
            >
              <MapPin className="size-4 text-brand-primary" />
              Mumbai, MH
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel className="text-xs font-medium text-muted-foreground">
              Choose your city
            </DropdownMenuLabel>
            {cities.map((city) => (
              <DropdownMenuItem key={city}>
                <MapPin className="text-muted-foreground" />
                {city}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="outline"
          className="group hidden h-10 flex-1 justify-start rounded-full border-border bg-muted/40 px-4 font-normal text-muted-foreground hover:border-brand-primary/40 hover:bg-background hover:text-muted-foreground lg:flex"
        >
          <Search className="text-muted-foreground transition-colors group-hover:text-brand-primary" />
          <span className="flex-1 truncate text-left">
            Search lawyers, specialties, document types…
          </span>
          <Kbd>⌘K</Kbd>
        </Button>

        <div className="flex-1 lg:hidden" />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hidden h-10 gap-2.5 rounded-full bg-muted/60 px-3 text-sm font-medium hover:bg-muted md:inline-flex"
              aria-label="Upcoming consultations"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                <CalendarClock className="size-3.5" />
              </span>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                  Next consult
                </span>
                <span className="text-xs font-semibold text-brand-secondary">
                  {nextConsultation.when} · {nextConsultation.time}
                </span>
              </span>
              <ChevronDown className="size-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-96 p-0">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm font-semibold">Upcoming consultations</p>
              <Link
                href="/consultations"
                className="text-xs font-medium text-brand-primary hover:underline"
              >
                View all
              </Link>
            </div>
            <DropdownMenuSeparator className="my-0" />
            <div className="flex flex-col">
              {upcomingConsultations.map((c, idx) => (
                <ConsultationItem
                  key={c.lawyer}
                  consultation={c}
                  isNext={idx === 0}
                />
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          variant="ghost"
          size="icon"
          className="hidden text-muted-foreground hover:text-foreground md:inline-flex"
          aria-label="Search"
        >
          <Search className="lg:hidden" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          aria-label="Help"
          className="hidden text-muted-foreground hover:text-foreground md:inline-flex"
        >
          <LifeBuoy />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative text-muted-foreground hover:text-foreground"
            >
              <Bell />
              <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full bg-brand-primary text-[10px] font-semibold text-primary-foreground">
                3
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm font-semibold">Notifications</p>
              <Badge variant="secondary" className="text-[10px]">
                3 new
              </Badge>
            </div>
            <DropdownMenuSeparator className="my-0" />
            <div className="flex flex-col">
              <NotificationItem
                title="Consultation confirmed"
                description="Adv. Rajesh Khanna confirmed your 4:00 PM slot."
                time="5m"
              />
              <NotificationItem
                title="New message"
                description="Adv. Priya Sharma sent you a document for review."
                time="1h"
              />
              <NotificationItem
                title="Payment received"
                description="₹2,500 refund credited to your wallet."
                time="3h"
              />
            </div>
            <DropdownMenuSeparator className="my-0" />
            <Link
              href="/notifications"
              className="block px-4 py-3 text-center text-sm font-medium text-brand-primary hover:bg-muted"
            >
              View all notifications
            </Link>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              aria-label="Account menu"
            >
              <Avatar size="default">
                <AvatarFallback className="bg-brand-secondary text-primary-foreground">
                  AS
                </AvatarFallback>
                <AvatarBadge className="bg-emerald-500" />
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <div className="flex items-center gap-3 px-2 py-2">
              <Avatar size="lg">
                <AvatarFallback className="bg-brand-secondary text-primary-foreground">
                  AS
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold">
                  Ananya Singh
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  ananya.singh@email.com
                </span>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Briefcase />
              My Cases
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Star />
              Saved Lawyers
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard />
              Payments & Wallet
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <HelpCircle />
              Help Center
            </DropdownMenuItem>
            <DropdownMenuItem>
              <User />
              Become a Lawyer
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-sm p-0">
            <SheetHeader className="border-b border-border px-6 py-5">
              <SheetTitle className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-primary text-primary-foreground">
                  <Scale className="size-5" />
                </span>
                <span className="text-brand-secondary">
                  vakil<span className="text-brand-primary">.</span>
                </span>
              </SheetTitle>
            </SheetHeader>

            <div className="space-y-4 px-6 py-4">
              <div>
                <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  City
                </p>
                <Button variant="outline" size="lg" className="w-full justify-between">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="text-brand-primary" />
                    Mumbai, MH
                  </span>
                  <ChevronDown className="text-muted-foreground" />
                </Button>
              </div>
              <div className="rounded-2xl bg-brand-secondary p-4 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium tracking-wide text-primary-foreground/70 uppercase">
                    Next consultation
                  </p>
                  <span className="flex size-7 items-center justify-center rounded-full bg-brand-primary/20 text-brand-primary">
                    <CalendarClock className="size-3.5" />
                  </span>
                </div>
                <p className="mt-2 text-base font-semibold">
                  {nextConsultation.lawyer}
                </p>
                <p className="text-xs text-primary-foreground/70">
                  {nextConsultation.specialty} · {nextConsultation.mode}
                </p>
                <p className="mt-2 text-sm font-medium">
                  {nextConsultation.when} · {nextConsultation.time}
                  {nextConsultation.starting && (
                    <span className="ml-2 rounded-full bg-brand-primary/20 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-brand-primary uppercase">
                      Starts {nextConsultation.starting}
                    </span>
                  )}
                </p>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 bg-brand-primary hover:bg-brand-primary/90"
                  >
                    <Video />
                    Join
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary-foreground/20 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  >
                    Details
                  </Button>
                </div>
              </div>
            </div>

            <Separator />

            <nav className="flex flex-col px-3 py-2">
              <MobileLink href="/cases" icon={<Briefcase />} label="My Cases" />
              <MobileLink href="/saved" icon={<Star />} label="Saved Lawyers" />
              <MobileLink href="/payments" icon={<CreditCard />} label="Payments & Wallet" />
              <MobileLink href="/settings" icon={<Settings />} label="Settings" />
              <MobileLink href="/help" icon={<HelpCircle />} label="Help Center" />
            </nav>

            <Separator />

            <div className="px-6 py-4">
              <Button variant="outline" size="lg" className="w-full">
                <User />
                Become a Lawyer
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function NotificationItem({
  title,
  description,
  time,
}: {
  title: string;
  description: string;
  time: string;
}) {
  return (
    <button
      type="button"
      className="flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-muted"
    >
      <span className="mt-1 size-2 shrink-0 rounded-full bg-brand-primary" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm font-medium">{title}</span>
        <span className="line-clamp-2 text-xs text-muted-foreground">
          {description}
        </span>
      </div>
      <span className="shrink-0 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        {time}
      </span>
    </button>
  );
}

function MobileLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-brand-primary [&_svg]:size-4 [&_svg]:text-muted-foreground"
    >
      {icon}
      {label}
    </Link>
  );
}

type Consultation = {
  lawyer: string;
  specialty: string;
  initials: string;
  when: string;
  time: string;
  mode: string;
  starting?: string;
};

function ConsultationItem({
  consultation,
  isNext,
}: {
  consultation: Consultation;
  isNext: boolean;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0">
      <Avatar size="default">
        <AvatarFallback className="bg-brand-secondary text-primary-foreground">
          {consultation.initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col leading-tight">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">
            {consultation.lawyer}
          </span>
          {isNext && consultation.starting && (
            <span className="shrink-0 rounded-full bg-brand-primary/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-brand-primary uppercase">
              {consultation.starting}
            </span>
          )}
        </div>
        <span className="truncate text-xs text-muted-foreground">
          {consultation.specialty} · {consultation.mode}
        </span>
        <span className="mt-0.5 text-xs font-medium text-foreground">
          {consultation.when} · {consultation.time}
        </span>
      </div>
      {isNext ? (
        <Button size="sm" className="shrink-0">
          <Video />
          Join
        </Button>
      ) : (
        <Button size="sm" variant="outline" className="shrink-0">
          Details
        </Button>
      )}
    </div>
  );
}
