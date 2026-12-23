import { ArrowUpRight } from "lucide-react";
import { buttonClasses, buttonIconNudge } from "@/components/ui/button-styles";
import { links } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";

const factIds = ["education", "location", "opportunity"] as const;

export function About() {
  const { messages } = useLanguage();
  const { about, hero } = messages;

  return (
    <section id="sobre" aria-labelledby="sobre-title">
      <div className="shell py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
          <h2 id="sobre-title" className="section-title">
            {about.title}
          </h2>

          <div>
            <div className="max-w-[42rem] space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer noopener"
              className={buttonClasses("outline", "md", "mt-7")}
            >
              {hero.viewCv}
              <span className="sr-only">({messages.opensNewTab})</span>
              <ArrowUpRight className={buttonIconNudge} aria-hidden />
            </a>
          </div>
        </div>

        <h3 className="sr-only">{about.factsLabel}</h3>
        <dl className="mt-10 grid gap-x-10 md:mt-16 md:grid-cols-3">
          {factIds.map((id) => (
            <div key={id} className="border-t border-border-strong py-4 md:pt-5">
              <dt className="text-muted-foreground">{about.facts[id].label}</dt>
              <dd className="mt-1 max-w-[24ch] font-display text-2xl leading-tight font-semibold tracking-[-0.02em] text-balance md:mt-2 lg:text-[1.75rem]">
                {about.facts[id].value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
