import type { Metadata } from "next";
import { LogoMark } from "@/components/LogoMark";
import { ArrowLink } from "@/components/ArrowLink";
import { PageIntro } from "@/components/PageIntro";
import { Portrait } from "@/components/Portrait";
import { Section } from "@/components/Section";
import { bring, employers } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Manuel Fernández works: making unclear problems clear, connecting scattered data, and measuring what gets built.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title="I make unclear problems clear enough to build and measure."
        aside={<Portrait size={160} priority className="h-[88px]! w-[88px]! sm:h-[120px]! sm:w-[120px]! lg:h-[160px]! lg:w-[160px]!" />}
      >
        <p>Product Manager in Amsterdam, working where data, systems and growth meet.</p>
      </PageIntro>

      <Section label="How I work">
        <div className="prose-body max-w-[60ch] sm:text-lg">
          <p>
            Most problems I take on start messy. The data sits in different tools, the question is vague, and nobody owns
            the answer yet. My job is to make the problem clear, decide what is worth building, and set up a way to know if
            it worked.
          </p>
          <p>
            I have done this in-house, for a bank, two sportswear brands and a home-appliance company. I work for my
            employer the way I would for a client: they bring the problem, I bring the way of working.
          </p>
        </div>
      </Section>

      <Section label="What I bring">
        <dl className="border-b border-rule">
          {bring.map((row) => (
            <div
              key={row.area}
              className="grid grid-cols-1 gap-y-1 border-t border-rule py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-x-8"
            >
              <dt className="display text-xl leading-tight">{row.area}</dt>
              <dd className="text-base-sm leading-relaxed text-muted">{row.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="Where I have worked">
        <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-3 lg:grid-cols-[2.3fr_1fr_1fr_1fr_1fr]" aria-label="Where I have worked">
          {employers.map((c) => (
            <li key={c.name} className="flex flex-col">
              <div className="flex h-9 items-center text-ink">
                {c.logo ? (
                  <LogoMark src={c.logo.src} ratio={c.logo.ratio} height={c.logo.ratio < 1.3 ? 36 : c.logo.ratio > 4 ? 22 : 30} label={c.logo.label} />
                ) : (
                  <p className="display text-2xl leading-none">{c.name}</p>
                )}
              </div>
              <p className="eyebrow mt-2">{c.name}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted">{c.sector}</p>
              {c.brands && (
                <div className="mt-3">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-ink">
                    {c.brands.logos.map((l) => (
                      <LogoMark key={l.label} src={l.src} ratio={l.ratio} height={l.ratio < 2 ? 32 : 16} label={l.label} />
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-faint">Brands: {c.brands.note}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <ArrowLink href="/work/">Selected work</ArrowLink>
          <ArrowLink href="/experience/">Roles and dates</ArrowLink>
        </div>
      </Section>
    </>
  );
}
