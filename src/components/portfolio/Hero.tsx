import { Fragment, type CSSProperties } from "react";
import { ArrowDown, FileDown } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { links, profile } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "./internalNavigation";

const vars = (values: Record<string, string | number>) => values as CSSProperties;
const rise = (delay: number) => vars({ "--rise-delay": `${delay}ms` });

/** Da mais próxima à mais distante do retrato. */
const plates = ["var(--layer-1)", "var(--layer-2)", "var(--abyss-border)"];

export function Hero() {
  const { messages } = useLanguage();
  const { hero } = messages;

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-abyss overflow-x-clip bg-background text-foreground"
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
              download={links.resumeFileName}
              className={buttonClasses("outline", "md", "max-sm:flex-1 max-sm:px-4")}
            >
              <FileDown className="h-4 w-4 shrink-0" aria-hidden />
              {hero.downloadCv}
            </a>
          </div>

          <p className="rise mt-5 text-base text-muted-foreground" style={rise(560)}>
            {hero.availability}
          </p>
        </div>

        <div className="hero-portrait">
          {plates.map((color, index) => (
            <span
              key={color}
              aria-hidden
              className="hero-plate"
              style={vars({ "--i": index + 1, "--plate": color, zIndex: plates.length - index })}
            />
          ))}
          <img
            src={profile.portrait}
            alt={hero.portraitAlt}
            width={800}
            height={1421}
            fetchPriority="high"
            className="z-[4] aspect-square object-[center_62%] md:aspect-[4/5] md:max-h-[min(calc(100svh-15rem),44rem)]"
          />
        </div>
      </div>
    </section>
  );
}
