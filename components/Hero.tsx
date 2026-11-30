import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreButton } from "./StoreButton";
import { AndroidWaitlist } from "./AndroidWaitlist";

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

/* The real Home screen: a screenshot from the app, framed as a phone.
   When Home changes, replace public/images/home.png — nothing here needs to
   follow it, which is the point: a hand-built copy of the screen drifts. */
function PhoneHome() {
  return (
    <div className="w-full max-w-[340px] rounded-[46px] bg-[#10151f] p-[9px] shadow-phone">
      <div className="overflow-hidden rounded-[38px] bg-background">
        <Image
          src="/images/home.png"
          alt="The Noa app's Home screen: today's tasks with one running late, tomorrow's plan, and the Ask Noa bar"
          width={1206}
          height={2622}
          sizes="(max-width: 400px) 90vw, 322px"
          className="block h-auto w-full"
          priority
        />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid w-full max-w-[1120px] items-center gap-12 px-6 pt-16 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]"
    >
      <div className="flex flex-col gap-[26px]">
        <Link
          href="/features/ai-assistants"
          className="group inline-flex items-center gap-2.5 self-start rounded-full bg-card py-[6px] pl-[6px] pr-[15px] whitespace-nowrap text-[14px] font-semibold leading-none text-primaryText shadow-surface-xs transition-colors hover:text-accent"
        >
          <span className="rounded-full bg-accent px-2.5 py-[6px] text-[11px] font-bold uppercase leading-none tracking-[0.08em] text-white">
            New
          </span>
          <span className="sm:hidden">Works with Claude &amp; ChatGPT</span>
          <span className="hidden sm:inline">Use Noa from Claude or ChatGPT</span>
          <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>

        <h1 className="font-display text-[clamp(40px,6.2vw,68px)] leading-[1.02] text-primaryText">
          One calm app for the whole household.
        </h1>

        <p className="max-w-[520px] text-[19px] leading-[1.6] text-secondaryText">
          Calendars, tasks, shopping lists and reminders — together in one place,
          shared with your family, and there whenever you message Noa on WhatsApp or
          ask Claude or ChatGPT.
        </p>

        <div className="flex flex-col items-start gap-3">
          <StoreButton placement="hero" />
          <AndroidWaitlist placement="hero" />
        </div>

        <div className="flex flex-wrap gap-[18px]">
          {["Free to download", "Household free for 7 days", "Cancel anytime"].map((t) => (
            <span key={t} className="flex items-center gap-2 text-sm font-medium leading-none text-secondaryText">
              <Check />
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <PhoneHome />
      </div>
    </section>
  );
}
