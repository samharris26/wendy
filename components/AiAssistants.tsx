import Link from "next/link";
import { Calendar, CheckSquare, ListChecks } from "lucide-react";
import { Reveal } from "./Reveal";
import { Added, Assistant, Chat, You } from "./AssistantChat";

const POINTS = [
  ["Send a plan to Noa", "Say “send this to Noa” and the events, lists and reminders land where the family can see them."],
  ["Ask what’s on", "“Am I free on Saturday?” It reads your Noa calendar, then books the slot you’re free for."],
  ["Deletes ask first", "Adding happens straight away. Nothing is removed until you’ve said yes in the chat."],
];

/** Homepage section: using Noa from Claude or ChatGPT (the assistant connector). */
export function AiAssistants() {
  return (
    <section
      id="ai-assistants"
      className="mx-auto grid w-full max-w-[1120px] items-center gap-10 px-6 pt-24 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]"
    >
      <Reveal className="flex flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          <span className="eyebrow">New &middot; Claude and ChatGPT</span>
          <h2 className="font-display text-[clamp(32px,4.4vw,44px)] leading-[1.08] text-primaryText">
            Plan it with your AI. Keep it in Noa.
          </h2>
          <p className="text-[17px] leading-[1.6] text-secondaryText">
            Connect Noa to Claude or ChatGPT and your assistant can read and add to your calendar,
            tasks and lists, in plain language.
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          {POINTS.map(([title, copy]) => (
            <div key={title} className="flex flex-col gap-1.5 rounded-[22px] bg-card p-5">
              <h3 className="text-[18px] font-semibold leading-[1.25] text-primaryText">{title}</h3>
              <p className="text-[15px] leading-[1.6] text-secondaryText">{copy}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/features/ai-assistants"
            className="rounded-[20px] bg-primaryText px-6 py-4 text-[16px] font-semibold leading-none text-white shadow-button transition-colors hover:bg-[#0a2338] hover:text-white"
          >
            How to connect it
          </Link>
          <span className="text-[13px] font-medium leading-[1.4] text-meta">
            On Single and Household, and in your free first week
          </span>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <Chat>
          <You>Plan us a weekend in the Cotswolds, 13&ndash;14 Dec. Kids too.</You>
          <Assistant>
            <span className="text-meta">Here&rsquo;s a plan for the weekend&hellip;</span>
          </Assistant>
          <You>Looks great. Send it to Noa.</You>
          <Assistant>
            <span className="mb-1.5 block">Done. In your Noa now:</span>
            <Added icon={Calendar}>Check in, Sat 13 Dec, 3pm</Added>
            <Added icon={Calendar}>Dinner in Bourton, Sat 7:30pm</Added>
            <Added icon={ListChecks}>&ldquo;Cotswolds weekend&rdquo; list, 9 things to pack and buy</Added>
            <Added icon={CheckSquare}>Ask Gran to feed the cat, due Thu</Added>
          </Assistant>
        </Chat>
      </Reveal>
    </section>
  );
}
