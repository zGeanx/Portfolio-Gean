import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Maximize2, X } from "lucide-react";
import { buttonClasses, buttonIconNudge } from "@/components/ui/button-styles";
import { links, projects, type Project } from "@/data/portfolio";
import { useLanguage, type Messages } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";
import { TechIcon } from "./TechIcon";

type ProjectLabels = Messages["projects"];
type ProjectCopy = ProjectLabels["entries"][Project["id"]];

const mobileShotCrop: Record<Project["id"], string> = {
  "pulso-tv": "max-md:origin-[50%_12%] max-md:scale-[1.16]",
  "sistema-de-folgas": "max-md:origin-[50%_8%] max-md:scale-[1.85]",
  "api-pulso": "max-md:origin-center max-md:scale-[1.06]",
  "books-library": "max-md:origin-[50%_8%] max-md:scale-[1.32]",
};

function hostname(url: string) {
  return new URL(url).host.replace(/^www\./, "");
}

function ProjectCase({
  project,
  copy,
  labels,
  opensNewTab,
  onOpenPreview,
}: {
  project: Project;
  copy: ProjectCopy;
  labels: ProjectLabels;
  opensNewTab: string;
  onOpenPreview: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const titleId = `projeto-${project.id}-title`;
  const [descExpanded, setDescExpanded] = useState(false);
  const [stackExpanded, setStackExpanded] = useState(false);

  return (
    <li id={`projeto-${project.id}`} className="border-b border-border">
      <article
        aria-labelledby={titleId}
        className="grid gap-3.5 py-5 md:gap-8 md:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16"
      >
        <div data-reveal="" className="flex min-w-0 flex-col lg:col-span-5">
          <p className="font-mono text-xs text-muted-foreground">{copy.category}</p>
          <h3
            id={titleId}
            className="display mt-1.5 text-[1.65rem] leading-[1.02] md:mt-5 md:text-[clamp(2rem,4.5vw,2.75rem)]"
            translate="no"
          >
            {project.name}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-primary md:mt-3">{copy.highlight}</p>
          <p
            className={cn(
              "mt-2.5 text-[15px] leading-snug text-muted-foreground text-pretty md:mt-5 md:text-base md:leading-relaxed",
              !descExpanded && "max-md:line-clamp-3",
            )}
          >
            {copy.description}
          </p>
          <button
            type="button"
            aria-expanded={descExpanded}
            onClick={() => setDescExpanded((value) => !value)}
            className="-my-1.5 mt-0.5 inline-flex min-h-11 min-w-11 items-center gap-1 self-start font-mono text-xs font-medium text-primary active:opacity-80 md:hidden"
          >
            {descExpanded ? labels.readLess : labels.readMore}
          </button>

          <h4 className="sr-only">{labels.stackLabel}</h4>
          <ul className="mt-2.5 flex flex-wrap items-center gap-1.5 md:mt-6">
            {project.tech.map((tech, index) => (
              <li
                key={tech}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm border border-border px-2 py-1 font-mono text-xs text-muted-foreground",
                  index >= 3 && !stackExpanded && "max-md:hidden",
                )}
              >
                <TechIcon name={tech} className="h-3 w-3 shrink-0" />
                {tech}
              </li>
            ))}
            {project.tech.length > 3 && !stackExpanded && (
              <li className="md:hidden">
                <button
                  type="button"
                  onClick={() => setStackExpanded(true)}
                  aria-label={`${labels.expandStackAria} ${project.name}`}
                  className="-my-2 inline-flex min-h-11 min-w-11 items-center justify-center active:opacity-80"
                >
                  <span className="inline-flex items-center rounded-sm border border-border-strong bg-surface px-2 py-1 font-mono text-xs font-medium text-foreground">
                    +{project.tech.length - 3}
                  </span>
                </button>
              </li>
            )}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-2.5 md:mt-8 md:flex md:flex-wrap md:gap-3 lg:mt-auto lg:pt-10">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${labels.viewProject}: ${project.name} (${opensNewTab})`}
                className={buttonClasses(
                  "primary",
                  "sm",
                  "tappable-mobile max-md:w-full max-md:px-3",
                )}
              >
                {labels.viewProject}
                <ArrowUpRight className={buttonIconNudge} aria-hidden />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${labels.viewCode}: ${project.name} (${opensNewTab})`}
                className={buttonClasses(
                  "secondary",
                  "sm",
                  "tappable-mobile max-md:w-full max-md:px-3",
                )}
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden />
                {labels.viewCode}
              </a>
            )}
          </div>
        </div>

        {project.image && (
          <div data-reveal="" className="order-first min-w-0 lg:order-none lg:col-span-7">
            <button
              type="button"
              onClick={(event) => onOpenPreview(project, event.currentTarget)}
              aria-label={`${labels.zoomAria} ${project.name}`}
              className="project-shot project-shot-mobile block w-full overflow-hidden rounded-md border border-border bg-surface text-left md:hidden"
            >
              <span className="flex items-center justify-between gap-2 border-b border-border px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
                <span className="truncate">
                  {project.demo ? hostname(project.demo) : project.name}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-foreground/80">
                  <Maximize2 className="h-3 w-3" aria-hidden />
                  {labels.zoomShot}
                </span>
              </span>
              <span className="block aspect-[2.35/1] overflow-hidden bg-background">
                <span className="project-shot-zoom block h-full w-full">
                  <img
                    src={project.image}
                    alt={`${labels.screenshotAlt} ${project.name}`}
                    width={1200}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "h-full w-full object-cover object-top",
                      mobileShotCrop[project.id],
                    )}
                  />
                </span>
              </span>
            </button>

            <a
              href={project.demo ?? project.repo ?? undefined}
              target="_blank"
              rel="noreferrer noopener"
              tabIndex={-1}
              aria-hidden="true"
              className="project-shot hidden overflow-hidden rounded-md border border-border bg-surface transition-colors duration-200 md:block"
            >
              {project.demo && (
                <span className="flex items-center gap-2 border-b border-border px-3.5 py-2.5 font-mono text-[11px] text-muted-foreground">
                  {hostname(project.demo)}
                </span>
              )}
              <span className="block aspect-[2/1] overflow-hidden bg-background">
                <img
                  src={project.image}
                  alt={`${labels.screenshotAlt} ${project.name}`}
                  width={1200}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </span>
            </a>
          </div>
        )}
      </article>
    </li>
  );
}

export function Projects() {
  const { messages } = useLanguage();
  const labels = messages.projects;
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previewScrollRef = useRef<HTMLDivElement>(null);

  const centerPreviewScroll = useCallback(() => {
    const el = previewScrollRef.current;
    if (!el) return;
    el.scrollLeft = Math.max(0, Math.round((el.scrollWidth - el.clientWidth) / 2));
  }, []);

  const openPreview = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setPreviewProject(project);
  }, []);

  const closePreview = useCallback(() => {
    setPreviewProject(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!previewProject) return;
    closeBtnRef.current?.focus();
    requestAnimationFrame(centerPreviewScroll);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePreview();
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = () => {
      if (desktop.matches) setPreviewProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleMediaChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleMediaChange);
    };
  }, [previewProject, closePreview, centerPreviewScroll]);

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="border-b border-border">
      <div className="shell section-y">
        <div className="flex flex-col gap-4 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="projetos-title" title={labels.title} intro={labels.intro} />
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="link-underline inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start text-sm font-medium text-foreground hover:text-primary lg:self-auto"
          >
            <Github className="h-4 w-4" aria-hidden />
            {labels.moreOnGithub}
            <span className="sr-only">({messages.opensNewTab})</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>

        <ol className="mt-5 border-t border-border md:mt-16">
          {projects.map((project) => (
            <ProjectCase
              key={project.id}
              project={project}
              copy={labels.entries[project.id]}
              labels={labels}
              opensNewTab={messages.opensNewTab}
              onOpenPreview={openPreview}
            />
          ))}
        </ol>
      </div>

      {previewProject && previewProject.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
          onClick={closePreview}
          className="fade-in fixed inset-0 z-[70] flex flex-col justify-between bg-background/95 p-4 pt-[max(1rem,env(safe-area-inset-top,0px))] pb-[max(1rem,env(safe-area-inset-bottom,0px))] backdrop-blur-md md:hidden"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex items-center justify-between gap-3 border-b border-border pb-3"
          >
            <div className="min-w-0">
              <p
                id="project-lightbox-title"
                className="truncate font-semibold text-foreground"
                translate="no"
              >
                {previewProject.name}
              </p>
              {previewProject.demo && (
                <p className="truncate font-mono text-xs text-muted-foreground">
                  {hostname(previewProject.demo)}
                </p>
              )}
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closePreview}
              aria-label={labels.closePreview}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-foreground active:scale-95"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="my-auto flex flex-col gap-2 py-2">
            <div
              ref={previewScrollRef}
              onClick={(event) => event.stopPropagation()}
              className="w-full touch-pan-x overflow-x-auto overflow-y-hidden overscroll-contain rounded-sm border border-border bg-surface"
            >
              <img
                src={previewProject.image}
                alt={`${labels.screenshotAlt} ${previewProject.name}`}
                onLoad={centerPreviewScroll}
                className="mx-auto block h-[54dvh] max-h-[480px] w-auto max-w-none select-none"
              />
            </div>
            <p className="text-center font-mono text-[11px] text-muted-foreground">
              {labels.panHint}
            </p>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="grid grid-cols-2 gap-2.5 border-t border-border pt-3"
          >
            {previewProject.demo && (
              <a
                href={previewProject.demo}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonClasses("primary", "sm", "w-full px-3")}
              >
                {labels.viewProject}
                <ArrowUpRight className={buttonIconNudge} aria-hidden />
              </a>
            )}
            {previewProject.repo && (
              <a
                href={previewProject.repo}
                target="_blank"
                rel="noreferrer noopener"
                className={buttonClasses("secondary", "sm", "w-full px-3")}
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden />
                {labels.viewCode}
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
