import { Fragment, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { buttonClasses, buttonIconNudge } from "@/components/ui/button-styles";
import { layerIds, layerSummary, links, profile } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "./internalNavigation";

const vars = (values: Record<string, string | number>) => values as CSSProperties;
const rise = (delay: number) => vars({ "--rise-delay": `${delay}ms` });

export function Hero() {
  const { messages } = useLanguage();
  const { hero, layers } = messages;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-abyss overflow-x-clip bg-background text-foreground max-md:scroll-mt-20"
    >
      <div className="shell grid gap-10 pt-8 pb-[5.25rem] md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:items-center md:gap-10 md:pt-6 lg:min-h-[min(calc(100svh-var(--header-height)),52rem)] lg:gap-20">
        <div>
          <h1 id="hero-title" className="hero-title display">
            {/* Chave por posição: trocar de idioma muda o texto sem repetir a entrada. */}
            {hero.title.split(" ").map((word, index) => (
              <Fragment key={index}>
                <span className="hero-word" style={vars({ "--i": index })}>
                  <span>{word}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p
            className="rise mt-6 max-w-[35rem] text-lg leading-relaxed text-pretty text-muted-foreground md:mt-8 lg:text-xl lg:leading-relaxed"
            style={rise(420)}
          >
            {hero.description}
          </p>

          <div className="rise mt-7 flex flex-wrap gap-3 md:mt-9" style={rise(500)}>
            <a
              href="#projetos"
              onClick={(event) => scrollToSection(event, "projetos")}
              className={buttonClasses("primary", "md", "max-sm:flex-1 max-sm:px-4")}
            >
              {hero.viewProjects}
              <ArrowDown
                className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/button:translate-y-0.5"
                aria-hidden
              />
            </a>
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer noopener"
              className={buttonClasses("outline", "md", "max-sm:flex-1 max-sm:px-4")}
            >
              {hero.viewCv}
              <span className="sr-only">({messages.opensNewTab})</span>
              <ArrowUpRight className={buttonIconNudge} aria-hidden />
            </a>
          </div>
        </div>

        <div className="hero-portrait w-full md:max-w-[max(18rem,calc(100svh-13rem-4*var(--step)))] md:justify-self-end">
          <ul aria-label={hero.layersLabel}>
            {layerIds.map((layer, index) => (
              <li
                key={layer}
                className="hero-plate"
                data-layer={layer}
                style={vars({ "--i": index + 1, zIndex: layerIds.length - index })}
              >
                <span className="font-semibold">{layers[layer]}</span>
                <span>{layerSummary[layer]}</span>
              </li>
            ))}
          </ul>
          <img
            src={profile.portrait}
            alt={hero.portraitAlt}
            width={800}
            height={1421}
            fetchPriority="high"
            className="z-[5] aspect-square object-[center_60%]"
          />
        </div>
      </div>
    </section>
  );
}
