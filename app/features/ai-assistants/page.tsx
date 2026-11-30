import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckSquare, ListChecks, Trash2 } from "lucide-react";
import { OG_IMAGES } from "@/lib/og";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DockedBar } from "@/components/DockedBar";
import { Reveal } from "@/components/Reveal";
import { StoreButton } from "@/components/StoreButton";
import { ConnectorUrl } from "@/components/ConnectorUrl";

const title = "Use Noa from Claude or ChatGPT | Noa";
const description =
  "Connect Noa to Claude or ChatGPT. Plan a weekend in the chat, say “send this to Noa”, and the events, shopping list and reminders land in your family calendar. Deletes always ask first.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/features/ai-assistants" },
  openGraph: { title, description, type: "website", images: OG_IMAGES },
};

/* ── Chat miniatures ──────────────────────────────────────────── */

function Chat({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[26px] bg-card">
      <div className="flex items-center gap-3 border-b border-hairline px-5 py-4">
        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-accentTint text-[15px] font-bold leading-none text-accent">
          AI
        </span>
        <span className="flex flex-col gap-[3px]">
          <span className="text-[16px] font-semibold leading-none text-primaryText">{label}</span>
          <span className="text-[12px] font-medium leading-none text-meta">connected to Noa</span>
        </span>
      </div>
      <div className="flex flex-col gap-3 px-5 py-[18px]">{children}</div>
    </div>
  );
}

function You({ children }: { children: React.ReactNode }) {
  return (
    <span className="self-end max-w-[80%] rounded-[18px_18px_6px_18px] bg-primaryText px-[15px] py-3 text-[15px] font-medium leading-[1.45] text-white">
      {children}
    </span>
  );
}

function Assistant({ children }: { children: React.ReactNode }) {
  return (
    <div className="self-start max-w-[88%] rounded-[18px_18px_18px_6px] bg-surface px-[15px] py-3 text-[15px] font-medium leading-[1.6] text-primaryText">
      {children}
    </div>
  );
}

function Added({ icon: Icon, children }: { icon: typeof Calendar; children: React.ReactNode }) {
  return (
    <span className="flex items-start gap-2.5 py-1">
      <Icon className="mt-[3px] h-4 w-4 flex-none text-accent" />
      <span>{children}</span>
    </span>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */

const STEPS = [
  {
    n: "1",
    title: "Open your assistant’s connectors",
    copy: "In Claude or ChatGPT, go to Settings → Connectors and choose to add a custom connector.",
  },
  {
    n: "2",
    title: "Paste Noa’s address",
    copy: "Give it a name (“Noa” is fine) and paste the address below.",
  },
  {
    n: "3",
    title: "Sign in to Noa",
    copy: "A Noa page opens. Sign in the same way you do in the app.",
  },
  {
    n: "4",
    title: "Press Allow",
    copy: "Noa shows what the assistant is asking for: your calendar, tasks and lists. Allow it, and you’re done.",
  },
];

const QUESTIONS = [
  {
    q: "What can the assistant see?",
    a: "Exactly what you see in Noa: your own calendars, tasks and lists, plus whatever your household shares with you. Nothing more. It can’t see someone else’s private list, and it can’t touch your settings, plan or household.",
  },
  {
    q: "How do I disconnect it?",
    a: "In Noa on the web (app.asknoa.app), go to Settings → Connected assistants and press Disconnect. It stops working straight away. You can also remove the connector in Claude or ChatGPT.",
  },
  {
    q: "Does it work with my Apple calendar?",
    a: "It can read Apple calendar events, but only as fresh as your iPhone’s last sync with Noa, and it won’t change them (they belong to your iPhone). Google calendars are read live, and new events go to Google where the app would put them.",
  },
  {
    q: "Which assistants does it work with?",
    a: "Claude and ChatGPT. Noa uses MCP, the standard way assistants connect to apps, so others may work too, but those are the two I’ve built it for and tested.",
  },
  {
    q: "Why isn’t Noa in the connector directory?",
    a: "It’s new, so for now you add it by its address. I’ll put it in Claude’s and ChatGPT’s directories once it’s had some real use.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Navbar />

      {/* ── Hero ── */}
      <section className="mx-auto grid w-full max-w-[1120px] items-center gap-12 px-6 pt-16 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
        <div className="flex flex-col gap-[26px]">
          <span className="eyebrow">New &middot; Works with Claude and ChatGPT</span>
          <h1 className="font-display text-[clamp(36px,5.4vw,56px)] leading-[1.06] text-primaryText">
            Use Noa from Claude or ChatGPT.
          </h1>
          <p className="max-w-[520px] text-[19px] leading-[1.6] text-secondaryText">
            Plan something with your AI assistant, then say &ldquo;send this to Noa&rdquo;. The
            events go on your calendar, the shopping goes on a list and the reminders go in your
            tasks. Or just ask it what&rsquo;s on this week.
          </p>
          <a
            href="#connect"
            className="self-start rounded-[20px] bg-primaryText px-6 py-4 text-[16px] font-semibold leading-none text-white shadow-button transition-colors hover:bg-[#0a2338] hover:text-white"
          >
            How to connect it
          </a>
        </div>

        <Reveal>
          <Chat label="Your assistant">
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

      {/* ── Note from Sam ── */}
      <section className="mx-auto w-full max-w-[800px] px-6 pt-24">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-[26px] bg-card p-8 md:p-10">
            <span className="eyebrow">Why I made this</span>
            <p className="text-[17px] leading-[1.7] text-secondaryText">
              I plan a lot of things in an AI chat now: a weekend away, a birthday party, what
              we&rsquo;re eating this week. The plan was always good. The annoying bit was copying it
              all into Noa afterwards, one event and one list item at a time.
            </p>
            <p className="text-[17px] leading-[1.7] text-secondaryText">
              So now the assistant can do that part. It talks to Noa directly, so everything ends
              up in the same place as the rest of the family&rsquo;s week, and everyone who shares
              it sees it.
            </p>
            <span className="text-[15px] font-semibold text-primaryText">Sam, who makes Noa</span>
          </div>
        </Reveal>
      </section>

      {/* ── Two ways to use it ── */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pt-24">
        <div className="mb-10 flex flex-col gap-2.5">
          <span className="eyebrow">What it does</span>
          <h2 className="font-display text-[clamp(32px,4.4vw,44px)] leading-[1.08] text-primaryText">
            Plan it there. Keep it in Noa.
          </h2>
        </div>

        <div className="grid items-start gap-10 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
          <Reveal className="flex flex-col gap-[18px]">
            <h3 className="text-[22px] font-semibold leading-[1.25] text-primaryText">Ask what&rsquo;s on</h3>
            <p className="text-[16px] leading-[1.6] text-secondaryText">
              Your assistant can read your Noa calendar, tasks and lists, so it can answer the
              questions you&rsquo;d normally open three apps for. Then it can act on the answer.
            </p>
            <Chat label="Your assistant">
              <You>Am I free on Saturday?</You>
              <Assistant>
                Leo has swimming at 10 and you&rsquo;re at Grandma&rsquo;s for lunch at 12:30.
                You&rsquo;re free from 2.
              </Assistant>
              <You>Book the cinema at 3 for all of us</You>
              <Assistant>Added Cinema, Sat 3&ndash;5pm, to the Family calendar.</Assistant>
            </Chat>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-[18px]">
            <h3 className="text-[22px] font-semibold leading-[1.25] text-primaryText">
              Nothing gets deleted without asking
            </h3>
            <p className="text-[16px] leading-[1.6] text-secondaryText">
              Adding and changing things happens straight away. Anything that removes something
              stops first: Noa tells the assistant exactly what would go, and nothing is deleted
              until you&rsquo;ve said yes in the chat.
            </p>
            <Chat label="Your assistant">
              <You>Clear out the old weekend trip list</You>
              <Assistant>
                <span className="flex items-start gap-2.5">
                  <Trash2 className="mt-[3px] h-4 w-4 flex-none text-danger" />
                  <span>
                    That deletes &ldquo;Weekend Trip&rdquo; and its 6 items. It&rsquo;s shared with
                    your household. Shall I go ahead?
                  </span>
                </span>
              </Assistant>
              <You>Yes</You>
              <Assistant>Deleted.</Assistant>
            </Chat>
          </Reveal>
        </div>
      </section>

      {/* ── How to connect ── */}
      <section id="connect" className="mx-auto w-full max-w-[1120px] px-6 pt-24">
        <div className="mb-10 flex flex-col gap-2.5">
          <span className="eyebrow">How to connect</span>
          <h2 className="font-display text-[clamp(32px,4.4vw,44px)] leading-[1.08] text-primaryText">
            Two minutes, once.
          </h2>
          <p className="max-w-[640px] text-[16px] leading-[1.6] text-secondaryText">
            Noa isn&rsquo;t in Claude&rsquo;s or ChatGPT&rsquo;s connector directories yet, so for
            now you add it by its address. The menu names can differ a little between apps and plans;
            look for &ldquo;Connectors&rdquo;.
          </p>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="flex min-w-0 flex-col gap-3 rounded-[22px] bg-card p-[22px]"
            >
              <span className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-accentTint text-[16px] font-bold leading-none text-accent">
                {s.n}
              </span>
              <h3 className="text-[18px] font-semibold leading-[1.25] text-primaryText">{s.title}</h3>
              <p className="text-[15px] leading-[1.6] text-secondaryText">{s.copy}</p>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-col gap-3 rounded-[22px] bg-card p-[22px]">
          <span className="eyebrow">Noa&rsquo;s connector address</span>
          <ConnectorUrl />
          <p className="text-[14px] leading-[1.6] text-meta">
            Then try &ldquo;what&rsquo;s on in Noa this week?&rdquo; to check it&rsquo;s working.
          </p>
        </div>
      </section>

      {/* ── Plans ── */}
      <section className="mx-auto w-full max-w-[1120px] px-6 pt-24">
        <Reveal>
          <div className="flex flex-col gap-5 rounded-[34px] bg-primaryText p-11">
            <span className="eyebrow text-onNavyMeta">Who can use it</span>
            <h2 className="font-display text-[clamp(32px,4.4vw,42px)] leading-[1.08] text-white">
              Part of Noa&rsquo;s paid plans, and your free first week.
            </h2>
            <p className="max-w-[620px] text-[16px] leading-[1.65] text-onNavyBody">
              Connecting an assistant works on Single (&pound;19.99/yr) and Household
              (&pound;39.99/yr). Every new account gets Household free for its first 7 days, so
              you can try it straight away. On the free plan you can still connect, and your
              assistant will tell you it needs a paid plan.
            </p>
            <StoreButton placement="ai-assistants" variant="white" className="self-start" />
          </div>
        </Reveal>
      </section>

      {/* ── Questions ── */}
      <section className="mx-auto w-full max-w-[800px] px-6 pt-24">
        <h2 className="mb-8 font-display text-[clamp(28px,4vw,36px)] leading-[1.1] text-primaryText">
          Questions
        </h2>
        <div className="flex flex-col">
          {QUESTIONS.map((item) => (
            <div key={item.q} className="border-t border-border py-6">
              <h3 className="mb-2 text-[18px] font-semibold leading-[1.3] text-primaryText">{item.q}</h3>
              <p className="text-[16px] leading-[1.65] text-secondaryText">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[15px] leading-[1.6] text-secondaryText">
          Something not working, or an idea? Write to{" "}
          <a href="mailto:hello@asknoa.app">hello@asknoa.app</a>. I read everything. More on{" "}
          <Link href="/features/whatsapp-assistant">messaging Noa from WhatsApp</Link>.
        </p>
      </section>

      <Footer />
      <DockedBar />
    </div>
  );
}
