import { ArrowDown, Shield } from "lucide-react";
import Link from "next/link";
import { hero, planning, family, gather, community, widgets, privacy, pricing, faq as faqC, finalCta } from "@/content/site";
import { AppStoreBadge, Card, CheckList, Chip, Icon, IconTile, Section, SectionHead, btnText, type IconName } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ChatMock, DayOffScreen, EventCard, HomeScreen, Mascot, NotificationMock, ParentCard, Phone, SummaryCard, TodayScreen, WidgetsMock } from "@/components/mockups";
import { Faq, Plans } from "@/components/Interactive";

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute right-[-10%] top-10 h-[640px] w-[640px] rounded-full opacity-70" style={{ background: "radial-gradient(closest-side, rgba(208,200,250,.55), rgba(250,250,248,0))" }} />
        <div className="relative mx-auto grid max-w-content items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="text-[2.375rem] font-extrabold leading-[1.05] md:text-[3.75rem]">{hero.title}</h1>
            <p className="mt-5 max-w-[34rem] text-lg text-body">{hero.lead}</p>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <AppStoreBadge className="justify-center sm:justify-start" />
              <a href="#how-it-works" className={btnText}>{hero.secondary} <ArrowDown size={18} strokeWidth={1.75} aria-hidden="true" /></a>
            </div>
            <p className="mt-6 text-[13px] text-muted">{hero.trust}</p>
          </div>
          <div className="relative mx-auto flex h-[520px] w-full max-w-[540px] items-center justify-center md:h-[600px]">
            <div aria-hidden="true" className="absolute inset-x-4 inset-y-6 rounded-[48%_52%_46%_54%/52%_46%_54%_48%] bg-lavender/70" />
            <Phone label="Learnook Home screen showing the week card with the mascot, progress and why this plan" className="floaty absolute left-0 top-8 -rotate-3 md:left-0" width={248}><HomeScreen /></Phone>
            <Phone label="Learnook Today's to-dos with two tasks ticked and quick feedback chips" className="floaty-b absolute bottom-2 right-0 rotate-3 md:right-0" width={248}><TodayScreen /></Phone>
            <Chip className="absolute -left-1 top-1 bg-white shadow-float md:left-[-24px]">{hero.chips[0]}</Chip>
            <Chip className="absolute right-0 top-2 bg-yellow text-ink shadow-float md:right-[-8px]">{hero.chips[1]}</Chip>
            <Chip className="absolute bottom-6 left-0 bg-white shadow-float md:left-[-16px]">{hero.chips[2]}</Chip>
          </div>
        </div>
      </section>

      {/* 2. Smart planning */}
      <Section id={planning.id}>
        <Reveal><SectionHead title={planning.title} lead={planning.lead} /></Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {planning.cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <Card className="h-full"><IconTile name={c.icon as IconName} /><h3 className="mt-5 text-xl font-bold">{c.title}</h3><p className="mt-2 text-[16px] text-body">{c.body}</p></Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-5">
          <div className="rounded-card border border-lilac-border p-6 md:p-8" style={{ background: "linear-gradient(90deg,#EFEBFC,rgba(208,200,250,.5))" }}>
            <h3 className="text-2xl font-bold">{planning.feedback.title}</h3>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-[20px] bg-white p-5">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-deep"><Icon name="sparkles" size={18} /> {planning.feedback.why}</p>
                <p className="mt-1">{planning.feedback.whyBody}</p>
              </div>
              <div className="rounded-[20px] bg-white p-5" role="img" aria-label="Two rows of quick answer chips: how long it took, and how it felt">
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
          <Reveal className="flex justify-center"><Phone label="Learnook screen titled Take today off, showing the week shifting around a day off" width={260}><DayOffScreen /></Phone></Reveal>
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
        <Reveal className="mt-10 grid items-center gap-8 md:grid-cols-2">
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
          <div className="rounded-card border border-lilac-border bg-lilac p-6 md:p-12">
            <div className="flex items-center gap-4"><span className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-white text-deep"><Shield size={28} strokeWidth={1.75} aria-hidden="true" /></span></div>
            <h2 className="mt-5 text-[1.75rem] font-extrabold leading-tight md:text-[2.5rem]">{privacy.title}</h2>
            <p className="mt-3 max-w-prose text-body">{privacy.lead}</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {privacy.points.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-[20px] bg-white/80 p-5"><IconTile name={p.icon as IconName} /><div><h3 className="font-bold">{p.title}</h3><p className="mt-1 text-[16px] text-body">{p.body}</p></div></li>
              ))}
            </ul>
            <Link href="/privacy/" className={`${btnText} mt-6 -ml-4`}>{privacy.link} →</Link>
          </div>
        </Reveal>
      </Section>

      {/* 8. Pricing */}
      <Section id={pricing.id}>
        <Reveal><SectionHead title={pricing.title} center /></Reveal>
        <Reveal className="mx-auto max-w-3xl"><Plans /></Reveal>
      </Section>

      {/* 9. FAQ */}
      <Section tone="linen" id="faq">
        <Reveal><SectionHead title={faqC.title} center /></Reveal>
        <Reveal><Faq /></Reveal>
      </Section>

      {/* 10. Final CTA */}
      <Section>
        <Reveal>
          <div className="flex flex-col items-center rounded-card border border-lilac-border px-6 py-14 text-center md:py-20" style={{ background: "linear-gradient(135deg,#EFEBFC,rgba(208,200,250,.55))" }}>
            <Mascot size={110} />
            <h2 className="mt-4 text-[1.75rem] font-extrabold md:text-[2.5rem]">{finalCta.title}</h2>
            <p className="mb-8 mt-3 text-body">{finalCta.lead}</p>
            <AppStoreBadge />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
