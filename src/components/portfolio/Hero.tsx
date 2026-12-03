import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, FileDown } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { links, profile, publishedProjectCount } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { scrollToSection } from "./internalNavigation";

function MobileCountUp({ target }: { target: number }) {
  const [display, setDisplay] = useState(() => String(target).padStart(2, "0"));
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches || prefersReducedMotion()) return;
    const node = spanRef.current;
    if (!node || !("IntersectionObserver" in window)) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 600;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(String(Math.round(eased * target)).padStart(2, "0"));
          if (progress < 1) rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={spanRef} className="tabular-nums md:hidden">
      {display}
    </span>
  );
}

const rise = (delay: number) => ({ "--rise-delay": `${delay}ms` }) as CSSProperties;

const factCellBorders = [
  "md:pr-4",
  "md:border-l md:pl-6",
  "md:border-t md:pr-4 lg:border-t-0 lg:border-l lg:pl-6",
  "md:border-t md:border-l md:pl-6 lg:border-t-0",
];

export function Hero() {
  const { messages } = useLanguage();
  const { hero } = messages;
  const nameParts = profile.name.split(" ");
  const lastName = nameParts.pop() ?? "";
  const firstName = nameParts.join(" ");

  const publishedValue = String(publishedProjectCount).padStart(2, "0");
  const facts = [
    {
      key: "projects",
      label: hero.facts.projects.label,
      mobileLabel: hero.factsMobile.projects.label,
      value: publishedValue,
      mobileValue: publishedValue,
      detail: hero.facts.projects.detail,
      mobileDetail: hero.factsMobile.projects.detail,
    },
    {
      key: "focus",
      ...hero.facts.focus,
      mobileLabel: hero.factsMobile.focus.label,
      mobileValue: hero.factsMobile.focus.value,
      mobileDetail: hero.factsMobile.focus.detail,
    },
    {
      key: "education",
      ...hero.facts.education,
      mobileLabel: hero.factsMobile.education.label,
      mobileValue: hero.factsMobile.education.value,
      mobileDetail: hero.factsMobile.education.detail,
    },
    {
      key: "location",
      ...hero.facts.location,
      mobileLabel: hero.factsMobile.location.label,
      mobileValue: hero.factsMobile.location.value,
      mobileDetail: hero.factsMobile.location.detail,
    },
  ];

  return (
    <section id="inicio" aria-labelledby="hero-title" className="border-b border-border">
      <div className="shell grid gap-5 pt-4 pb-7 max-md:flex max-md:min-h-[calc(100svh-var(--header-height))] max-md:flex-col md:gap-8 md:pt-16 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-20 lg:pb-24">
        <div className="flex min-w-0 flex-col max-md:flex-1 lg:col-span-7">
          <div className="flex flex-col max-md:my-auto">
            <h1
              id="hero-title"
              className="rise display mt-0 text-[clamp(2.85rem,11.5vw,6.5rem)] md:mt-10 lg:text-[clamp(4.5rem,7.2vw,6.75rem)]"
              style={rise(60)}
            >
              {firstName} <span className="text-primary">{lastName}</span>
            </h1>

            <p
              className="rise mt-3.5 font-mono text-lg leading-snug text-primary md:mt-6 sm:text-xl"
              style={rise(120)}
            >
              <span className="sr-only">{hero.role}</span>
              <span aria-hidden className="max-md:inline-grid max-md:max-w-full">
                <span className="pointer-events-none invisible hidden select-none whitespace-nowrap [grid-area:1/1] max-md:inline">
                  {hero.role}
                </span>
                <span
                  className="typing-role max-md:[grid-area:1/1]"
                  style={
                    {
                      "--typing-width": `${hero.role.length}ch`,
                      "--typing-steps": hero.role.length,
                    } as CSSProperties
                  }
                >
                  {hero.role}
                </span>
              </span>
              <span className="mt-2 block font-sans text-base text-muted-foreground sm:text-lg">
                {hero.focus}
              </span>
            </p>

            <p
              className="rise mt-3.5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground text-pretty md:mt-5 md:text-lg"
              style={rise(180)}
            >
              {hero.description}
            </p>
          </div>

          <div
            className="rise mt-5 grid grid-cols-2 gap-2.5 md:mt-9 md:flex md:flex-row md:flex-wrap md:gap-3"
            style={rise(240)}
          >
            <a
              href="#projetos"
              onClick={(event) => scrollToSection(event, "projetos")}
              className={buttonClasses(
                "primary",
                "md",
                "tappable-mobile max-md:w-full max-md:px-3 max-md:text-sm",
              )}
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
              className={buttonClasses(
                "secondary",
                "md",
                "tappable-mobile max-md:w-full max-md:px-3 max-md:text-sm",
              )}
            >
              <FileDown className="h-4 w-4 shrink-0" aria-hidden />
              {hero.downloadCv}
            </a>
          </div>
        </div>

        <figure className="order-first max-md:mb-2.5 md:mb-3 lg:order-none lg:col-span-5 lg:mb-0">
          <div className="relative mx-auto w-full max-w-[22rem] max-md:max-w-[min(74%,16.25rem,calc(37svh*0.8))] lg:mr-0 lg:ml-auto lg:max-w-[420px]">
            <span aria-hidden className="frame-square" />
            <div className="portrait-frame portrait-in relative overflow-hidden rounded-md border border-border bg-surface">
              <img
                src={profile.avatar}
                alt={hero.profileAlt}
                width={800}
                height={1421}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="portrait-face"
              />
            </div>
          </div>
        </figure>
      </div>

      <div className="border-t border-border max-md:py-6">
        <h2 className="sr-only">{hero.factsLabel}</h2>
        <dl className="shell grid grid-cols-2 max-md:auto-rows-fr max-md:gap-2.5 lg:grid-cols-4">
          {facts.map((fact, index) => (
            <div
              key={fact.key}
              className={cn(
                "min-w-0 max-md:flex max-md:flex-col max-md:justify-between max-md:rounded-sm max-md:border max-md:border-border max-md:bg-surface max-md:p-3.5 md:py-8",
                factCellBorders[index],
              )}
            >
              <dt className="font-mono text-xs text-muted-foreground">
                <span className="md:hidden">{fact.mobileLabel}</span>
                <span className="max-md:hidden">{fact.label}</span>
              </dt>
              <dd className="mt-2 font-display text-lg leading-tight font-semibold tracking-tight [font-stretch:108%] md:mt-3 md:text-xl">
                {fact.key === "projects" ? (
                  <MobileCountUp target={publishedProjectCount} />
                ) : (
                  <span className="md:hidden">{fact.mobileValue}</span>
                )}
                <span className="max-md:hidden">{fact.value}</span>
              </dd>
              <dd className="mt-1 text-xs leading-snug text-muted-foreground md:mt-1.5 md:text-sm">
                <span className="md:hidden">{fact.mobileDetail}</span>
                <span className="max-md:hidden">{fact.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
