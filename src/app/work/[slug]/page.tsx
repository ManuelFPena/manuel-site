import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink } from "@/components/ArrowLink";
import { Container } from "@/components/Container";
import { Tags } from "@/components/Tags";
import { isHidden, showPrivate, showTodos, Text } from "@/components/Text";
import { isTodo, type CaseSection, type Figure } from "@/content/types";
import Image from "next/image";
import { Mat } from "@/components/Mat";
import { ProjectCover } from "@/components/ProjectCover";
import { SauceMap } from "@/components/sauces/SauceMap";
import { LiveMapEmbed } from "@/components/LiveMapEmbed";
import sargassoPoster from "../../../../public/projects/screens/sargasso-rd-macao-risk.jpg";
import { getPersonalProject, kindLabel, personalProjects, projects, type PersonalProject } from "@/content/projects";
import { caseStudies, getCaseStudy } from "@/content/work";
import { caseMedia, type CaseMedia, type CaseWidgetSpec } from "@/content/screens";
import { AppWindow, BrowserFrame } from "@/components/BrowserFrame";
import { UserStateFramework } from "@/components/UserStateFramework";
import { ModelEval } from "@/components/ModelEval";
import { AgentRoadmap } from "@/components/AgentRoadmap";
import type { ReactNode } from "react";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return [...caseStudies, ...personalProjects].map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug) ?? getPersonalProject(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}/` },
    openGraph: { title: c.title, description: c.summary, type: "article" },
  };
}

const sections: { key: "problem" | "context" | "myRole" | "approach" | "decision" | "outcome"; label: string }[] = [
  { key: "problem", label: "Situation" },
  { key: "context", label: "Context" },
  { key: "myRole", label: "Task" },
  { key: "approach", label: "Action" },
  { key: "decision", label: "Key decision" },
  { key: "outcome", label: "Result" },
];

function SectionBody({ section }: { section: CaseSection }) {
  if (Array.isArray(section.body)) {
    return (
      <ul className="space-y-2">
        {section.body.filter((item) => !isHidden(item)).map((item, i) => (
          <li key={i} className="flex gap-4">
            <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
            <span>
              <Text value={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if (isHidden(section.body)) return null;
  return isTodo(section.body) ? <Text value={section.body} /> : <p><Text value={section.body} /></p>;
}

function Figures({ figures }: { figures: Figure[] }) {
  const visible = figures.filter((f) => !f.private || showPrivate);
  if (visible.length === 0) return null;
  return (
    <dl className="mb-6 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
      {visible.map((f) => (
        <div
          key={f.label}
          className={`border-t pt-4 ${f.private ? "border-dashed border-private" : "border-ink"}`}
        >
          <dt className="sr-only">{f.label}</dt>
          <dd className="display text-6xl leading-none text-ink">{f.value}</dd>
          <dd className="mt-2 text-md leading-snug text-muted">
            {f.label}
            {f.private && <span className="ml-2 text-2xs text-private">Private</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Breadcrumb, title, summary and a three-cell meta row. Shared by case and personal project pages. */
function ProjectHeader({
  crumb,
  title,
  summary,
  meta,
  action,
}: {
  crumb: string;
  title: string;
  summary: string;
  meta: { label: string; value: ReactNode }[];
  /** Optional link under the summary, e.g. to a live app. */
  action?: ReactNode;
}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="eyebrow">
        <Link href="/work/" className="link-underline pb-0.5 hover:text-ink">
          Work
        </Link>
        <span aria-hidden="true"> / </span>
        <span className="text-accent">{crumb}</span>
      </nav>
      <h1 className="display mt-4 max-w-[20ch] text-6xl leading-[1.08] sm:text-7xl lg:text-9xl">{title}</h1>
      <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">{summary}</p>
      {action && <div className="mt-5">{action}</div>}

      <dl className="mt-8 grid max-w-[860px] grid-cols-1 border-t border-rule sm:grid-cols-3">
        {meta.map((m, i) => (
          <div
            key={m.label}
            className={
              i === 0
                ? "border-b border-rule py-4 sm:border-b-0 sm:pr-6"
                : i === meta.length - 1
                  ? "py-4 sm:pl-6"
                  : "border-b border-rule py-4 sm:border-b-0 sm:px-6"
            }
          >
            <dt className="eyebrow">{m.label}</dt>
            <dd className="mt-2 text-base-sm">{m.value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

/** One numbered row of a project page: number and label on the left, text on the right. */
function NumberedRow({ n, label, draft, children }: { n: number; label: string; draft?: boolean; children: ReactNode }) {
  return (
    <li className="grid grid-cols-1 gap-y-3 border-t border-rule py-6 lg:grid-cols-12 lg:gap-x-12 lg:py-8">
      <div className="lg:col-span-3">
        <h2 className="flex items-baseline gap-3">
          <span className="text-xs text-accent">{String(n).padStart(2, "0")}</span>
          <span className="display text-2xl leading-none">{label}</span>
        </h2>
        {draft && showTodos && <p className="eyebrow mt-3 text-todo">Draft · confirm or rewrite</p>}
      </div>
      <div className="prose-body max-w-[60ch] lg:col-span-9">{children}</div>
    </li>
  );
}

/** The project after this one in the grid order, so "Next" walks the whole grid. */
const nextProject = (slug: string) => {
  const i = projects.findIndex((x) => x.slug === slug);
  return projects[(i + 1) % projects.length];
};

function NextLinks({ slug }: { slug: string }) {
  const next = nextProject(slug);
  return (
    <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <ArrowLink href="/work/">All work</ArrowLink>
      <Link href={`/work/${next.slug}/`} className="group sm:text-right">
        <span className="eyebrow block">Next project</span>
        <span className="display mt-1.5 block text-2xl leading-tight transition-colors group-hover:text-accent">
          {next.title}
        </span>
      </Link>
    </div>
  );
}

/** Link out of a personal project (its live app), shown under the summary and at the end. */
function ProjectLink({ link }: { link: { href: string; label: string } }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 font-medium">
      {link.label} <span aria-hidden="true" className="text-accent">↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Lighter page for personal / fun projects: cover, a few short sections, screenshots. */
function PersonalProjectPage({ p }: { p: PersonalProject }) {
  return (
    <article>
      <Container className="pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pt-20">
        <ProjectHeader
          crumb={kindLabel[p.kind]}
          title={p.title}
          summary={p.summary}
          meta={[
            { label: "Type", value: kindLabel[p.kind] },
            { label: "Year", value: p.year ? <Text value={p.year} /> : "Ongoing" },
            { label: "Focus", value: <Tags items={p.tags} /> },
          ]}
          action={p.link && <ProjectLink link={p.link} />}
        />

        {/* A working embed comes first; with a gallery, the screenshots below do the job; otherwise the cover. */}
        {p.embed === "book-of-sauces" && (
          <div className="mt-8">
            <SauceMap />
          </div>
        )}
        {p.embed === "sargazo-rd" && (
          <div className="mt-8">
            <LiveMapEmbed
              src="/demos/sargazo-rd/#macao"
              title="Sargazo RD"
              poster={sargassoPoster}
              posterAlt="Sargazo RD with Playa Macao selected: regional risk, beach status and the latest satellite read"
            />
            <p className="eyebrow mt-3">
              A copy of the map with data up to 18 Dec 2026. Spanish interface.{" "}
              <a href="https://sargazord.netlify.app/" target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
                Live app at sargazord.netlify.app <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        )}
        {!p.embed && !p.gallery?.length && (
          <Mat className="mt-8 max-w-[860px]">
            <ProjectCover project={p} priority />
          </Mat>
        )}
      </Container>

      <Container className="pb-14 lg:pb-20">
        <ol className="border-b border-rule">
          {p.sections.map((section, n) => (
            <NumberedRow key={section.label} n={n + 1} label={section.label} draft={section.draft}>
              <SectionBody section={section} />
            </NumberedRow>
          ))}
        </ol>

        {p.gallery && p.gallery.length > 0 && (
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
            {p.gallery.map((g) => (
              <li key={g.caption} className={g.wide ? "sm:col-span-2" : undefined}>
                <figure>
                  {g.window ? (
                    <AppWindow title={g.window}>
                      <Image src={g.src} alt={g.alt} placeholder="blur" sizes="(min-width: 1024px) 960px, 100vw" className="block h-auto w-full" />
                    </AppWindow>
                  ) : (
                    <Mat>
                      <Image
                        src={g.src}
                        alt={g.alt}
                        placeholder="blur"
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className={g.wide ? "h-auto w-full" : "aspect-[4/3] h-auto w-full object-cover"}
                      />
                    </Mat>
                  )}
                  <figcaption className="eyebrow mt-3">{g.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}

        {p.link && (
          <div className="mt-8">
            <ProjectLink link={p.link} />
          </div>
        )}

        <NextLinks slug={p.slug} />
      </Container>
    </article>
  );
}

const DEMO_URL = "/private/page-audit/index.html";

/** Call to action for the private page audit demo. Local only (see screens.ts `private`). */
function DemoCta({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <aside className={`${className} max-w-[960px] rounded-panel border border-rule bg-surface p-5 sm:p-7`}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-[52ch]">
          <p className="eyebrow">
            Live demo{" "}
            <span className="ml-1 rounded-sm bg-private-bg px-1 text-2xs text-private outline-1 outline-dashed outline-private">Private</span>
          </p>
          <h2 className="display mt-2 text-3xl leading-[1.1] sm:text-4xl">
            {compact ? "See it run on a real page" : "Watch the agent audit a real product page"}
          </h2>
          {!compact && (
            <p className="mt-2 text-base-sm leading-relaxed text-muted">
              Scroll through a live Dutch product page while each finding pins itself to the exact spot, then get the fix list.
            </p>
          )}
        </div>
        <a
          href={DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-accent px-5 py-3 text-base-sm font-semibold text-bg transition-transform hover:-translate-y-0.5 sm:self-center"
        >
          Open the demo <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </aside>
  );
}

function CaseWidget({ widget, className }: { widget: CaseWidgetSpec; className: string }) {
  if (widget.kind === "page-audit-demo") return <DemoCta className={className} />;
  return (
    <figure className={`${className} max-w-[1040px]`}>
      <AppWindow title={widget.title}>
        {widget.kind === "user-states" && <UserStateFramework />}
        {widget.kind === "model-eval" && <ModelEval />}
        {widget.kind === "agent-roadmap" && <AgentRoadmap />}
      </AppWindow>
      <figcaption className="mt-3 max-w-[60ch] text-md leading-relaxed text-muted">{widget.caption}</figcaption>
    </figure>
  );
}

function CaseScreens({ media }: { media: CaseMedia }) {
  const [lead, ...rest] = media.screens ?? [];
  const widgets = (media.widget ? (Array.isArray(media.widget) ? media.widget : [media.widget]) : []).filter((w) => !w.private || showPrivate);
  return (
    <section aria-label="In the product" className="pb-10 sm:pb-14">
      {widgets.filter((w) => !w.after).map((w) => <CaseWidget key={w.kind} widget={w} className="mb-8" />)}
      {lead && (
        <figure className="max-w-[960px]">
          <BrowserFrame src={lead.src} alt={lead.alt} url={lead.url} priority />
          <figcaption className="mt-3 max-w-[60ch] text-md leading-relaxed text-muted">{lead.caption}</figcaption>
        </figure>
      )}
      {rest.length > 0 && (
        <ul className="mt-8 grid max-w-[960px] grid-cols-1 gap-8 sm:grid-cols-2">
          {rest.map((s) => (
            <li key={s.caption}>
              <figure>
                <BrowserFrame src={s.src} alt={s.alt} url={s.url} sizes="(min-width: 640px) 480px, 100vw" />
                <figcaption className="mt-3 text-md leading-relaxed text-muted">{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
      {widgets.filter((w) => w.after).map((w) => <CaseWidget key={w.kind} widget={w} className="mt-10" />)}
      {media.links && media.links.length > 0 && (
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {media.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-0.5 text-base-sm font-medium text-accent">
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </p>
      )}
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const personal = getPersonalProject(slug);
  if (personal) return <PersonalProjectPage p={personal} />;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  return (
    <article>
      <Container className="pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pt-20">
        <ProjectHeader
          crumb={c.index}
          title={c.title}
          summary={c.summary}
          meta={[
            { label: "Role", value: <Text value={c.role} /> },
            { label: "Period", value: <Text value={c.period} /> },
            { label: "Focus", value: <Tags items={c.tags} /> },
          ]}
        />
      </Container>

      <Container className="pb-14 lg:pb-20">
        {caseMedia[c.slug] && <CaseScreens media={caseMedia[c.slug]} />}
        <ol className="border-b border-rule">
          {sections.map(({ key, label }, n) => (
            <NumberedRow key={key} n={n + 1} label={label} draft={c[key].draft}>
              {key === "outcome" && c.figures && <Figures figures={c.figures} />}
              <SectionBody section={c[key]} />
            </NumberedRow>
          ))}
        </ol>

        {showPrivate && caseMedia[c.slug]?.widget && [caseMedia[c.slug].widget].flat().some((w) => w?.kind === "page-audit-demo") && (
          <DemoCta className="mt-10" compact />
        )}
        <NextLinks slug={c.slug} />
      </Container>
    </article>
  );
}
