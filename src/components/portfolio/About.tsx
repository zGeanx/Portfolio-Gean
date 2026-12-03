import type { CSSProperties } from "react";
import { pillars, projects } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "./internalNavigation";
import { SectionHeading } from "./SectionHeading";

const projectNames = new Map(projects.map((project) => [project.id, project.name]));

export function About() {
  const { messages } = useLanguage();
  const { about } = messages;

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="border-b border-border">
      <div className="shell section-y grid gap-7 md:gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="sobre-title" title={about.title} className="lg:sticky lg:top-28" />
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:pt-14">
          <div
            data-reveal=""
            className="space-y-3.5 text-[15px] leading-relaxed text-pretty md:space-y-5 md:text-lg md:leading-[1.7]"
          >
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 ? "text-foreground" : "text-muted-foreground"}>
                {paragraph}
              </p>
            ))}
          </div>

          <h3 data-reveal="" className="mt-7 text-lg font-semibold tracking-tight md:mt-14">
            {about.pillarsLabel}
          </h3>
          <ol className="mt-3 border-t border-border md:mt-5">
            {pillars.map((pillar, index) => {
              const copy = about.pillars[pillar.id];
              return (
                <li
                  key={pillar.id}
                  data-reveal=""
                  style={{ "--reveal-delay": `${index * 40}ms` } as CSSProperties}
                  className="grid gap-x-6 gap-y-1.5 border-b border-border py-3.5 sm:grid-cols-[2.5rem_1fr] md:gap-y-2 md:py-6"
                >
                  <span aria-hidden className="pt-1 font-mono text-xs text-primary">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-lg font-semibold tracking-tight">{copy.title}</h4>
                    <p className="mt-1.5 leading-relaxed text-muted-foreground">{copy.text}</p>
                    <div className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground max-md:mt-2.5">
                      <span className="max-md:mb-1.5 max-md:block">{about.evidenceLabel}:</span>{" "}
                      <span className="max-md:flex max-md:flex-wrap max-md:gap-1.5">
                        {pillar.projects.map((projectId, projectIndex) => (
                          <span key={projectId} className="max-md:inline-flex">
                            <a
                              href={`#projeto-${projectId}`}
                              onClick={(event) => scrollToSection(event, `projeto-${projectId}`)}
                              className="tappable-mobile text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-primary hover:decoration-primary max-md:inline-flex max-md:min-h-11 max-md:items-center max-md:rounded-sm max-md:border max-md:border-border-strong max-md:bg-surface max-md:px-2.5 max-md:text-[11px] max-md:whitespace-nowrap max-md:no-underline max-md:active:border-primary max-md:active:text-primary"
                            >
                              {projectNames.get(projectId)}
                            </a>
                            {projectIndex < pillar.projects.length - 1 && (
                              <span className="max-md:hidden">, </span>
                            )}
                          </span>
                        ))}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
