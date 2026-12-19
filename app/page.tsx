import Image from "next/image";
import mascot from "@/components/HomeMascot.webp";
import homeScreen from "@/components/screens/home.png";
import progressScreen from "@/components/screens/progress.png";
import weekScreen from "@/components/screens/week.webp";
import { ArrowDown, Shield } from "lucide-react";
import Link from "next/link";
import { hero, planning, family, gather, community, widgets, privacy, faq as faqC, finalCta } from "@/content/site";
import { AppLogo, AppStoreBadge, Card, CheckList, Chip, Icon, IconTile, Section, SectionHead, btnText, type IconName } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ChatMock, EventCard, NotificationMock, ParentCard, Phone, SummaryCard, WidgetsMock } from "@/components/mockups";
import { Faq } from "@/components/Interactive";

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-10 h-[640px] w-[640px] rounded-full opacity-70" style={{ background: "radial-gradient(closest-side, rgba(208,200,250,.55), rgba(250,250,248,0))" }} />
        <div className="relative mx-auto grid max-w-content items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="text-[clamp(2rem,9vw,3.75rem)] font-extrabold leading-[1.08] lg:text-[clamp(3rem,4.6vw,3.75rem)]">{hero.title}</h1>
            <p className="mt-5 max-w-[34rem] text-lg text-body">{hero.lead}</p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <AppStoreBadge className="justify-center sm:justify-start" />
              <a href="#how-it-works" className={btnText}>{hero.secondary} <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" /></a>
            </div>
            <p className="mt-6 text-[13px] text-muted">{hero.trust}</p>
          </div>
          <div className="relative mx-auto aspect-[9/10] w-full max-w-[540px]">
            <Phone screen={homeScreen} label="Learnook Home with the weekly overview and daily tasks" className="floaty max-w-[48%] absolute left-0 top-[2%] -rotate-3 md:left-0" width={248} />
            <Phone screen={progressScreen} label="Learnook Progress showing weekly learning hours and completed tasks" className="floaty-b max-w-[48%] absolute bottom-[2%] right-0 rotate-3 md:right-0" width={248} />
          </div>
        </div>
      </section>

      {/* 2. Smart planning */}
      <Section id={planning.id}>
        <Reveal><SectionHead title={planning.title} lead={planning.lead} /></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {planning.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <Card className="h-full"><IconTile name={c.icon as IconName} /><h3 className="mt-3 text-xl font-bold">{c.title}</h3><p className="mt-2 text-[16px] text-body">{c.body}</p></Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5">
          <div className="rounded-card border border-lilac-border p-4 md:p-5" style={{ background: "linear-gradient(90deg,#EFEBFC,rgba(208,200,250,.5))" }}>
            <h3 className="text-2xl font-bold">{planning.feedback.title}</h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              <div className="rounded-[20px] bg-white p-4">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-deep"><Icon name="sparkles" size={18} /> {planning.feedback.why}</p>
                <p className="mt-1">{planning.feedback.whyBody}</p>
              </div>
              <div className="rounded-[20px] bg-white p-4" role="img" aria-label="Two rows of quick answer chips: how long it took, and how it felt">
                <p className="font-semibold" aria-hidden="true">{planning.feedback.question}</p>
                <div aria-hidden="true" className="mt-3 flex flex-wrap gap-2">{planning.feedback.time.map((t, i) => <Chip key={t} className={i === 1 ? "!bg-accent !text-white" : ""}>{t}</Chip>)}</div>
                <div aria-hidden="true" className="mt-2 flex flex-wrap gap-2">{planning.feedback.feel.map((t, i) => <Chip key={t} className={i === 1 ? "!bg-accent !text-white" : ""}>{t}</Chip>)}</div>
              </div>
            </div>
            <p className="mt-4 text-[15px] text-body">{planning.feedback.note}</p>
          </div>
        </Reveal>
      </Section>

      {/* 3. Family days */}
      <Section tone="linen">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="flex justify-center"><Phone screen={weekScreen} label="Learnook weekly planner with Wednesday selected" className="relative max-w-full" width={260} /></Reveal>
          <Reveal>
            <h2 className="text-[1.75rem] font-extrabold leading-tight md:text-[2.5rem]">{family.title}</h2>
            <p className="mb-8 mt-3 text-body">{family.lead}</p>
            <CheckList items={family.points} />
            <div className="mt-8"><SummaryCard /></div>
          </Reveal>
        </div>
      </Section>

      {/* 4. Gather */}
      <Section id={gather.id}>
        <Reveal><SectionHead title={gather.title} lead={gather.lead} /></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {gather.events.map((e, i) => (
            <Reveal key={e.title} delay={i * 80}><EventCard e={e} icon={<Icon name={e.icon as IconName} size={40} className={e.tone === "mint" ? "text-mint-deep" : "text-deep"} />} /></Reveal>
          ))}
        </div>
        <Reveal className="mt-5 grid items-center gap-8 md:grid-cols-2">
          <CheckList items={gather.points} />
          <NotificationMock title={gather.notification.title} body={gather.notification.body} />
        </Reveal>
      </Section>

      {/* 5. Community */}
      <Section id={community.id} tone="pink">
        <Reveal><SectionHead title={community.title} lead={community.lead} /></Reveal>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <Reveal className="space-y-8"><ParentCard p={community.parent} /><CheckList items={community.points} /></Reveal>
          <Reveal delay={100}><ChatMock c={community.chat} /></Reveal>
        </div>
      </Section>

      {/* 6. Widgets */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-[1.75rem] font-extrabold leading-tight md:text-[2.5rem]">{widgets.title}</h2>
            <p className="mt-3 max-w-prose text-body">{widgets.lead}</p>
          </Reveal>
          <Reveal delay={100}><WidgetsMock /></Reveal>
        </div>
      </Section>

      {/* 7. Privacy */}
      <Section id={privacy.id} tone="linen">
        <Reveal>
          <div className="rounded-card border border-lilac-border bg-lilac p-4 sm:p-6">
            <div className="flex items-center gap-4"><span className="hidden shrink-0 sm:flex h-14 w-14 items-center justify-center rounded-[14px] bg-white text-deep"><Shield size={28} strokeWidth={1.75} aria-hidden="true" /></span>
              <h2 className="text-[1.75rem] font-extrabold leading-tight md:text-[2.5rem]">{privacy.title}</h2>
            </div>
            <p className="mt-3 max-w-prose text-body">{privacy.lead}</p>
            <ul className="mt-5 grid gap-3 md:grid-cols-2">
              {privacy.points.map((p) => (
                <li key={p.title} className="flex flex-col gap-4 rounded-[20px] bg-white/80 p-4 min-[480px]:flex-row"><IconTile name={p.icon as IconName} /><div><h3 className="font-bold">{p.title}</h3><p className="mt-1 text-[16px] text-body">{p.body}</p></div></li>
              ))}
            </ul>
            <Link href="/privacy/" className={`${btnText} mt-3 -ml-4`}>{privacy.link} →</Link>
          </div>
        </Reveal>
      </Section>

      {/* 8. FAQ */}
      <Section tone="linen" id="faq">
        <Reveal><SectionHead title={faqC.title} center /></Reveal>
        <Reveal><Faq /></Reveal>
      </Section>

      {/* 9. Final CTA */}
      <Section>
        <Reveal>
          <div className="relative mt-12 flex flex-col items-center rounded-card border border-lilac-border px-6 py-14 text-center md:py-20" style={{ background: "linear-gradient(135deg,#EFEBFC,rgba(208,200,250,.55))" }}>
            <Image src={mascot} alt="" className="pointer-events-none absolute top-0 right-6 h-auto w-28 -translate-y-[86%] sm:right-[10%] sm:w-40 lg:w-44" />
            <AppLogo size={104} />
            <h2 className="mt-4 text-[1.75rem] font-extrabold md:text-[2.5rem]">{finalCta.title}</h2>
            <p className="mb-8 mt-3 text-body">{finalCta.lead}</p>
            <AppStoreBadge />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
