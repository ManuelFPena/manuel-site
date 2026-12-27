import { ArrowLink } from "@/components/ArrowLink";
import { Container } from "@/components/Container";
import { Evolution } from "@/components/Evolution";
import { Portrait } from "@/components/Portrait";
import { Principles } from "@/components/Principles";
import { Section } from "@/components/Section";
import { ProjectGrid } from "@/components/ProjectGrid";
import { projects } from "@/content/projects";
import { contactHref, contactLinks, site } from "@/content/site";
import { isTodo } from "@/content/types";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Product Owner, Digital Experience (Home.ID)",
  worksFor: { "@type": "Organization", name: "Versuni" },
  address: { "@type": "PostalAddress", addressLocality: "Amsterdam", addressCountry: "NL" },
  url: site.url,
  knowsAbout: ["Product management", "E-commerce", "Digital analytics", "Consumer experience", "Experimentation"],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* Hero */}
      <Container className="pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-20">
        <div className="flex items-center gap-4">
          <Portrait size={64} priority />
          <p className="eyebrow">
            <span className="block text-ink">{site.name}</span>
            {site.role} <span aria-hidden="true">·</span> {site.location}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-y-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-8">
            <h1 className="display max-w-[18ch] text-6xl leading-[1.08] sm:text-8xl lg:text-10xl">
              {site.tagline}
            </h1>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
              Ten years across analytics, data products and e-commerce. I turn fragmented data and unclear problems into
              products teams can ship and measure.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Contact">
              {contactLinks.map(({ label, value, kind }) =>
                isTodo(value) ? null : (
                  <li key={label}>
                    <a
                      href={contactHref(value, kind)}
                      {...(kind === "url" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="link-underline pb-0.5 text-accent hover:text-ink"
                    >
                      {label}
                      {kind === "url" && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <ArrowLink href="/work/">Selected work</ArrowLink>
              <ArrowLink href="/about/">About me</ArrowLink>
            </div>
          </div>

          {/* Signature: the intersection, set as a typographic stack */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-3">Where I work</p>
            <ul
              className="flex flex-wrap gap-x-3 gap-y-1 text-lg lg:block lg:border-t lg:border-rule"
              aria-label="Disciplines"
            >
              {site.disciplines.map((d, i) => (
                <li
                  key={d}
                  className="flex items-baseline gap-2 leading-tight lg:gap-3 lg:border-b lg:border-rule lg:py-2.5 lg:leading-none"
                >
                  <span aria-hidden="true" className={`text-xs text-accent lg:w-3 ${i === 0 ? "hidden lg:inline" : ""}`}>
                    {i === 0 ? "" : "×"}
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <Section id="thread" label="The thread" title="From reading the data to owning the decision.">
        <Evolution />
      </Section>

      <Section id="projects" label="Personal projects" title="Things I build for fun.">
        <ProjectGrid projects={projects.filter((p) => p.kind === "personal")} />
        <p className="mt-8 text-sm text-muted">
          Case studies from my work are shared on request.{" "}
          <a href="/work/" className="link-underline pb-0.5 text-accent hover:text-ink">
            Request access
          </a>
        </p>
      </Section>

      <Section id="principles" label="How I work" title="Five principles.">
        <Principles />
      </Section>
    </>
  );
}
