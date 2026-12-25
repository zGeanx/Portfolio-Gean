import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Github, Layers } from "lucide-react";
import { buttonClasses, buttonIconNudge } from "@/components/ui/button-styles";
import { layerIds, links, projects, type LayerId, type Project } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { LayerStack } from "./LayerStack";

/** Os dois primeiros ocupam a largura toda (com lados alternados); os demais dividem a linha. */
type ProjectLayout = "wide" | "wide-reverse" | "half";

const layoutFor = (index: number): ProjectLayout =>
  index === 0 ? "wide" : index === 1 ? "wide-reverse" : "half";

function ProjectCase({ project, layout }: { project: Project; layout: ProjectLayout }) {
  const { messages } = useLanguage();
  const { projects: labels, layers, opensNewTab } = messages;
  const [open, setOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);
  const titleId = `projeto-${project.id}-title`;
  const stageId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const wide = layout !== "half";
  const demoLabel = project.demoIsApi ? labels.viewEndpoints : labels.viewProject;

  // Mostra a vista por camadas uma única vez; depois disso, só o botão manda.
  useEffect(() => {
    const stage = stageRef.current;
    if (!project.opensOnScroll || !stage || prefersReducedMotion()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        if (!entry?.isIntersecting) return;
        timer = setTimeout(() => {
          observer.disconnect();
          if (!touched.current) setOpen(true);
        }, 900);
      },
      { threshold: 0.5 },
    );
    observer.observe(stage);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [project.opensOnScroll]);

  return (
    <li
      id={`projeto-${project.id}`}
      data-reveal=""
      className={cn("min-w-0 scroll-mt-24", wide && "lg:col-span-2")}
    >
      <article
        aria-labelledby={titleId}
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-3xl bg-surface",
          wide && "lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-stretch",
          layout === "wide-reverse" && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]",
        )}
      >
        <div
          ref={stageRef}
          id={stageId}
          className={cn(
            "project-stage relative flex flex-col justify-center px-3 pt-4 pb-17 md:px-6",
            layout === "wide-reverse" && "lg:order-last",
          )}
        >
          <LayerStack
            faces={project.faces}
            imageAlt={`${labels.screenshotAlt} ${project.name}`}
            open={open}
            activeLayer={open ? activeLayer : null}
            className="mx-auto max-w-[44rem]"
          />
          <button
            type="button"
            aria-controls={stageId}
            onClick={() => {
              touched.current = true;
              setOpen((value) => !value);
            }}
            className={buttonClasses(
              "solid",
              "sm",
              "absolute bottom-4 left-1/2 -translate-x-1/2 md:bottom-5",
            )}
          >
            <Layers className="h-4 w-4 shrink-0" aria-hidden />
            <span key={String(open)} className="fade-swap">
              {open ? labels.closeLayers : labels.openLayers}
            </span>
            <span className="sr-only">: {project.name}</span>
          </button>
        </div>

        <div className="flex flex-1 flex-col p-6 md:p-9 lg:justify-center xl:p-11">
          <h3
            id={titleId}
            translate="no"
            className="font-display text-[2rem] leading-tight font-semibold tracking-[-0.025em] md:text-4xl"
          >
            {project.name}
          </h3>
          <p className="mt-3 text-pretty text-muted-foreground">{labels.entries[project.id]}</p>
          <p className="mt-3 text-pretty">{labels.decisions[project.id]}</p>

          <h4 className="sr-only">{labels.layersLabel}</h4>
          <dl className="mt-6">
            {layerIds.map((layer) => (
              <div
                key={layer}
                onPointerEnter={() => setActiveLayer(layer)}
                onPointerLeave={() => setActiveLayer(null)}
                className="grid grid-cols-[6.75rem_minmax(0,1fr)] items-start gap-3 border-t border-border py-2.5"
              >
                <dt className="flex items-center gap-2.5 text-base font-semibold">
                  <span className="layer-swatch" data-layer={layer} aria-hidden />
                  {layers[layer]}
                </dt>
                <dd className="text-base text-pretty">{project.layers[layer].join(", ")}</dd>
              </div>
            ))}
          </dl>

          <div className={cn("flex flex-wrap gap-3 pt-6", !wide && "mt-auto")}>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${demoLabel}: ${project.name} (${opensNewTab})`}
                className={buttonClasses("solid", "sm", "max-sm:flex-1")}
              >
                {demoLabel}
                <ArrowUpRight className={buttonIconNudge} aria-hidden />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${labels.viewCode}: ${project.name} (${opensNewTab})`}
                className={buttonClasses("outline", "sm", "max-sm:flex-1")}
              >
                <Github className="h-4 w-4 shrink-0" aria-hidden />
                {labels.viewCode}
              </a>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

export function Projects() {
  const { messages } = useLanguage();
  const labels = messages.projects;

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="relative -mt-7 rounded-t-[1.75rem] bg-background"
    >
      <div className="shell py-16 md:py-24">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <h2 id="projetos-title" className="section-title">
              {labels.title}
            </h2>
            <p className="mt-4 max-w-[38rem] text-lg text-pretty text-muted-foreground">
              {labels.intro}
            </p>
          </div>
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="link-line inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start font-semibold lg:self-auto"
          >
            {labels.moreOnGithub}
            <span className="sr-only">({messages.opensNewTab})</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <ul className="mt-9 grid gap-5 md:mt-14 md:gap-7 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCase key={project.id} project={project} layout={layoutFor(index)} />
          ))}
        </ul>
      </div>
    </section>
  );
}
