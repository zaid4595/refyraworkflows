import { ThemeToggle } from "@/components/theme-toggle";
import { BOOK_CALL_HREF } from "@/lib/site-config";

const containerClass = "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10";
const uiLabelClass =
  "text-[11px] font-medium uppercase tracking-[0.16em] text-text/65";
const primaryCtaClass =
  "inline-flex h-12 items-center justify-center rounded-full border border-accent bg-accent px-6 text-sm font-medium text-bg transition-colors hover:bg-accent-light hover:text-text";
const secondaryCtaClass =
  "inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-accent hover:text-accent";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <header className="border-b border-border">
        <div className={`${containerClass} flex items-center justify-between gap-4 py-5`}>
          <a href="#" className="text-sm font-medium uppercase tracking-[0.12em]">
            Refyra Workflows
          </a>
          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-7 text-sm md:flex">
              <a href="#how-it-works" className="transition-colors hover:text-accent">
                How it works
              </a>
              <a href="#results" className="transition-colors hover:text-accent">
                Results
              </a>
              <a href="#pricing" className="transition-colors hover:text-accent">
                Pricing
              </a>
            </nav>
            <a
              href={BOOK_CALL_HREF}
              className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
            >
              Book a call
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="border-b border-border">
        <div
          className={`${containerClass} grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:py-24`}
        >
          <div className="space-y-8">
            <p className="inline-flex rounded-full border border-accent bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-bg">
              REFYRA WORKFLOWS
            </p>
            <h1 className="max-w-3xl text-4xl leading-[1.02] font-medium sm:text-5xl lg:text-7xl">
              Handle more clients. Hire no one.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-text/80 sm:text-xl">
              I build automation systems for solo web designers &mdash; so your
              proposals, onboarding, and client communication run themselves.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={BOOK_CALL_HREF} className={primaryCtaClass}>
                Book a free strategy call
              </a>
              <a href="#how-it-works" className={secondaryCtaClass}>
                See how it works &darr;
              </a>
            </div>
          </div>
          <div className="grid content-end gap-4">
            <article className="border border-border p-5">
              <p className={uiLabelClass}>Delivery</p>
              <p className="mt-3 text-2xl leading-tight font-medium">
                14 days to go live
              </p>
            </article>
            <article className="border border-border p-5">
              <p className={uiLabelClass}>Founder-led</p>
              <p className="mt-3 text-base leading-relaxed text-text/80">
                One person builds everything. No handoffs, no junior team.
              </p>
            </article>
            <article className="border border-border p-5">
              <p className={uiLabelClass}>Starting point</p>
              <p className="mt-3 text-base leading-relaxed text-text/80">
                Plans start at $500/month.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="results" className="border-b border-border">
        <div className={`${containerClass} py-14 sm:py-16`}>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="border border-border p-6">
              <p className={uiLabelClass}>Card 1</p>
              <h2 className="mt-3 text-2xl leading-tight font-medium">
                14-day delivery
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text/80">
                Every automation is built and live within two weeks.
              </p>
            </article>
            <article className="border border-border p-6">
              <p className={uiLabelClass}>Card 2</p>
              <h2 className="mt-3 text-2xl leading-tight font-medium">
                Built for web designers
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text/80">
                Systems designed around how design businesses actually run
                &mdash; not generic templates.
              </p>
            </article>
            <article className="border border-border p-6">
              <p className={uiLabelClass}>Card 3</p>
              <h2 className="mt-3 text-2xl leading-tight font-medium">
                1 builder, not a team
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text/80">
                You work directly with me start to finish. No handoffs, no
                junior staff.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="pricing" className="border-b border-border">
        <div className={`${containerClass} py-16 sm:py-20`}>
          <p className={uiLabelClass}>Pricing</p>
          <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl">
            What I build for you
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text/80">
            For solo web designers doing $20k&ndash;$45k/year who are ready to
            take on more work without adding headcount.
          </p>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <article className="flex h-full flex-col border border-border p-6 sm:p-7">
              <p className={uiLabelClass}>Package 1</p>
              <h3 className="mt-3 text-2xl leading-tight font-medium">
                Automation System &mdash; $500/month
              </h3>
              <ul className="mt-6 space-y-3 text-base leading-relaxed text-text/85">
                <li>
                  Automated proposal delivery &mdash; inquiry to sent proposal,
                  no manual work
                </li>
                <li>
                  Client onboarding sequence &mdash; contracts, welcome emails,
                  next steps, automatic
                </li>
                <li>
                  Communication follow-ups &mdash; reminders, check-ins, and
                  status updates that run themselves
                </li>
                <li>Any issue fixed within 24 hours</li>
                <li>Live in 14 days</li>
              </ul>
              <a
                href={BOOK_CALL_HREF}
                className={`${primaryCtaClass} mt-8 w-full sm:w-fit`}
              >
                Book your strategy call &rarr;
              </a>
            </article>

            <article className="flex h-full flex-col border border-border p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <p className={uiLabelClass}>Package 2</p>
                <span className="rounded-full border border-accent bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-bg">
                  Most popular
                </span>
              </div>
              <h3 className="mt-3 text-2xl leading-tight font-medium">
                Full AI Growth System &mdash; $1,500/month
              </h3>
              <ul className="mt-6 space-y-3 text-base leading-relaxed text-text/85">
                <li>Full audit of your business operations</li>
                <li>
                  Complete automation stack built across every client
                  touchpoint
                </li>
                <li>Lead capture and follow-up system</li>
                <li>AI agent for client communication</li>
                <li>Review and referral automation</li>
                <li>Monthly strategy call</li>
              </ul>
              <a
                href={BOOK_CALL_HREF}
                className={`${primaryCtaClass} mt-8 w-full sm:w-fit`}
              >
                Book your strategy call &rarr;
              </a>
            </article>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-text/70">
            Most designers start with the Automation System.
          </p>
        </div>
      </section>

      <section id="how-it-works" className="border-b border-border">
        <div className={`${containerClass} py-16 sm:py-20`}>
          <p className={uiLabelClass}>Process</p>
          <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl">
            How it works
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <article className="border border-border p-6">
              <p className={uiLabelClass}>Step 1 &mdash; Strategy call (Day 1)</p>
              <p className="mt-4 text-base leading-relaxed text-text/85">
                We spend 30 minutes mapping exactly where your business is
                losing time. I identify the highest-impact automation for your
                specific workflow.
              </p>
            </article>
            <article className="border border-border p-6">
              <p className={uiLabelClass}>
                Step 2 &mdash; I build it (Days 2&ndash;13)
              </p>
              <p className="mt-4 text-base leading-relaxed text-text/85">
                I handle everything. You answer a few questions and share
                access. No meetings, no back and forth, no learning curve for
                you.
              </p>
            </article>
            <article className="border border-border p-6">
              <p className={uiLabelClass}>Step 3 &mdash; You go live (Day 14)</p>
              <p className="mt-4 text-base leading-relaxed text-text/85">
                I deliver a tested, working system with a walkthrough. You
                approve it. It runs from that day forward.
              </p>
            </article>
          </div>
          <p className="mt-8 text-lg leading-relaxed font-medium">
            You stay focused on clients. The admin takes care of itself.
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div
          className={`${containerClass} grid gap-8 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr]`}
        >
          <div>
            <p className={uiLabelClass}>About</p>
            <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl">
              Who&apos;s behind this
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-text/85 sm:text-lg">
              <p>
                I&apos;m Zaid &mdash; I&apos;ve been obsessed with design since I was
                a kid. Packaging, posters, thumbnails &mdash; I taught myself all
                of it before I was a teenager.
              </p>
              <p>
                I got into automation because I kept seeing the same problem:
                talented designers spending their best hours on admin work
                instead of actual client work. Proposals chased manually.
                Onboarding done by hand. Follow-ups forgotten.
              </p>
              <p>
                I built Refyra to fix that. I work with solo web designers
                specifically because I understand how your business runs &mdash;
                and I know exactly where the time gets wasted.
              </p>
              <p>
                Every system I build is tailored to your workflow. Not a
                template dropped into your tools. An actual system built around
                how you work.
              </p>
            </div>
            <p className="mt-8 text-sm font-medium uppercase tracking-[0.12em] text-text/70">
              &mdash; Zaid, Founder of Refyra Workflows
            </p>
          </div>

          <aside className="border border-border p-5 sm:p-6">
            <p className={uiLabelClass}>Photo of Zaid</p>
            <div className="mt-4 flex min-h-[320px] items-center justify-center border border-dashed border-border px-5 text-center text-sm leading-relaxed text-text/70">
              Founder photo placeholder
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text/70">
              Final headshot can be dropped in here later with no layout
              change.
            </p>
          </aside>
        </div>
      </section>

      <section className="border-b border-border">
        <div className={`${containerClass} py-16 sm:py-20`}>
          <p className={uiLabelClass}>FAQ</p>
          <h2 className="mt-4 text-3xl leading-tight font-medium sm:text-4xl">
            Common questions
          </h2>

          <div className="mt-8">
            <details className="border-t border-border py-5" open>
              <summary className="cursor-pointer list-none text-lg leading-relaxed font-medium [&::-webkit-details-marker]:hidden">
                Q: Will I need to learn new software?
              </summary>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-text/80">
                A: No. I build inside the tools you already use or handle the
                setup entirely. You don&apos;t touch anything technical.
              </p>
            </details>
            <details className="border-t border-border py-5">
              <summary className="cursor-pointer list-none text-lg leading-relaxed font-medium [&::-webkit-details-marker]:hidden">
                Q: What if the automation breaks?
              </summary>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-text/80">
                A: Every system is tested before handoff and comes with a full
                walkthrough. Since you&apos;re on a monthly plan, any issue gets
                fixed within 24 hours &mdash; no waiting, no extra charge.
              </p>
            </details>
            <details className="border-t border-border py-5">
              <summary className="cursor-pointer list-none text-lg leading-relaxed font-medium [&::-webkit-details-marker]:hidden">
                Q: How long does it actually take?
              </summary>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-text/80">
                A: 14 days from our first call to a live system. I use proven
                build frameworks so delivery is fast without cutting corners.
              </p>
            </details>
            <details className="border-t border-border py-5">
              <summary className="cursor-pointer list-none text-lg leading-relaxed font-medium [&::-webkit-details-marker]:hidden">
                Q: Who is this not for?
              </summary>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-text/80">
                A: If you&apos;re looking for a plug-and-play template you set up
                yourself, this isn&apos;t for you. I build custom systems around
                how your specific business runs. That takes real collaboration
                &mdash; and delivers real results.
              </p>
            </details>
            <details className="border-t border-b border-border py-5">
              <summary className="cursor-pointer list-none text-lg leading-relaxed font-medium [&::-webkit-details-marker]:hidden">
                Q: What&apos;s the investment?
              </summary>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-text/80">
                A: Plans start at $500/month. Everything is scoped on our
                strategy call so you know exactly what you&apos;re getting before
                you commit.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section id="final-cta" className="border-b border-border">
        <div className={`${containerClass} py-16 text-center sm:py-20`}>
          <h2 className="text-3xl leading-tight font-medium sm:text-4xl">
            Ready to stop doing admin work?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text/80">
            Book a free 30-minute strategy call. I&apos;ll map out exactly what
            your business needs &mdash; no obligation.
          </p>
          <a
            href={BOOK_CALL_HREF}
            className={`${primaryCtaClass} mt-8 min-w-[220px]`}
          >
            Book your call &rarr;
          </a>
          <p className="mt-4 text-sm leading-relaxed text-text/70">
            You&apos;ll hear back within 24 hours to confirm your time.
          </p>
        </div>
      </section>

      <footer className="py-7">
        <div
          className={`${containerClass} flex flex-col gap-2 text-sm text-text/75 sm:flex-row sm:items-center sm:justify-between`}
        >
          <p className="font-medium">Refyra Workflows</p>
          <p>&copy; 2026 Refyra Workflows. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
