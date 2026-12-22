import { FileDown } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { links } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";

const factIds = ["education", "location", "opportunity"] as const;

export function About() {
  const { messages } = useLanguage();
  const { about, hero } = messages;

  return (
    <section id="sobre" aria-labelledby="sobre-title">
      <div className="shell grid gap-6 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-20">
        <h2 id="sobre-title" className="section-title">
          {about.title}
        </h2>

        <div>
          <div className="max-w-[42rem] space-y-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="sr-only">{about.factsLabel}</h3>
          <dl className="mt-8 grid max-w-[42rem] gap-x-8 sm:grid-cols-[auto_1fr]">
            {factIds.map((id) => (
              <div
                key={id}
                className="border-t border-border py-3 sm:col-span-2 sm:grid sm:grid-cols-subgrid"
              >
                <dt className="text-muted-foreground">{about.facts[id].label}</dt>
                <dd className="font-semibold">{about.facts[id].value}</dd>
              </div>
            ))}
          </dl>

          <a
            href={links.resume}
            download={links.resumeFileName}
            className={buttonClasses("outline", "md", "mt-6")}
          >
            <FileDown className="h-4 w-4 shrink-0" aria-hidden />
            {hero.downloadCv}
          </a>
        </div>
      </div>
    </section>
  );
}
