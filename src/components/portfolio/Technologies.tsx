import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { techGroups } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { TechIcon } from "./TechIcon";

type TechGroupId = (typeof techGroups)[number]["id"];

export function Technologies() {
  const { messages } = useLanguage();
  const { technologies } = messages;
  const [activeGroupId, setActiveGroupId] = useState<TechGroupId>("frontend");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(
    0,
    techGroups.findIndex((group) => group.id === activeGroupId),
  );
  const activeGroup = techGroups[activeIndex];
  const activeCopy = technologies.groups[activeGroup.id];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % techGroups.length;
    else if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + techGroups.length) % techGroups.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = techGroups.length - 1;
    else return;

    event.preventDefault();
    setActiveGroupId(techGroups[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="tecnologias"
      aria-labelledby="tecnologias-title"
      className="border-b border-border"
    >
      <div className="shell section-y">
        <SectionHeading
          id="tecnologias-title"
          title={technologies.title}
          intro={technologies.intro}
        />

        <div data-reveal="" className="mt-5 md:hidden">
          <div
            role="tablist"
            aria-label={technologies.tabsLabel}
            className="relative grid grid-cols-3 gap-0 rounded-sm border border-border bg-surface p-1"
          >
            <span
              aria-hidden="true"
              style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
              className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-[2px] bg-foreground transition-transform duration-200 ease-[var(--ease-out)]"
            />
            {techGroups.map((group, index) => {
              const isActive = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tech-tab-${group.id}`}
                  aria-selected={isActive}
                  aria-controls={`tech-panel-${group.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveGroupId(group.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "relative z-10 inline-flex min-h-11 items-center justify-center rounded-[2px] px-2 font-mono text-xs font-medium transition-colors duration-200",
                    isActive
                      ? "text-background"
                      : "text-muted-foreground active:text-foreground",
                  )}
                >
                  {technologies.groups[group.id].tab}
                </button>
              );
            })}
          </div>

          <div
            key={activeGroup.id}
            id={`tech-panel-${activeGroup.id}`}
            role="tabpanel"
            aria-labelledby={`tech-tab-${activeGroup.id}`}
            className="fade-swap pt-4"
          >
            <div className="mb-2 flex items-baseline gap-2.5">
              <span aria-hidden className="font-mono text-xs text-primary">
                0{activeIndex + 1}
              </span>
              <h3 className="text-lg font-semibold tracking-tight">{activeCopy.title}</h3>
            </div>
            <p className="mb-3 text-sm leading-snug text-muted-foreground">{activeCopy.summary}</p>
            <ul className="grid grid-cols-2 gap-2">
              {activeGroup.items.map((item, itemIndex) => (
                <li
                  key={item}
                  style={{ "--stagger-delay": `${itemIndex * 30}ms` } as CSSProperties}
                  className="mobile-stagger-item flex min-h-11 min-w-0 items-center gap-2 rounded-sm border border-border bg-surface px-2.5 py-2 text-[13px] leading-tight text-foreground/90"
                >
                  <TechIcon name={item} className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 hidden border-t border-border sm:mt-16 md:block">
          {techGroups.map((group, index) => {
            const copy = technologies.groups[group.id];
            return (
              <div
                key={group.id}
                data-reveal=""
                style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
                className="grid gap-5 border-b border-border py-8 sm:py-10 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    <span aria-hidden className="font-mono text-xs font-normal text-primary">
                      0{index + 1}
                    </span>
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:pl-7 lg:max-w-[30ch]">
                    {copy.summary}
                  </p>
                </div>
                <ul className="flex flex-wrap content-start gap-2 lg:col-span-8">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="tech-chip inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3 py-2 text-sm text-muted-foreground"
                    >
                      <TechIcon name={item} className="h-4 w-4 shrink-0 transition-colors" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
