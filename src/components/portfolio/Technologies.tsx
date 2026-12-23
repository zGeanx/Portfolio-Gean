import type { CSSProperties } from "react";
import { layerIds, otherTechByLayer, techByLayer } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { TechIcon } from "./TechIcon";

export function Technologies() {
  const { messages } = useLanguage();
  const { technologies, layers } = messages;

  return (
    <section id="tecnologias" aria-labelledby="tecnologias-title">
      <div className="shell pt-16 pb-9 md:pt-24 md:pb-14">
        <h2 id="tecnologias-title" className="section-title max-w-[14ch]">
          {technologies.title}
        </h2>
      </div>

      <ol>
        {layerIds.map((layer, index) => (
          <li
            key={layer}
            className="band"
            data-layer={layer}
            style={{ "--i": index } as CSSProperties}
          >
            <div className="shell band-body grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
              <div>
                <h3 className="flex h-[var(--band-peek)] items-center font-display text-[1.75rem] font-semibold tracking-[-0.025em] md:text-4xl">
                  {layers[layer]}
                </h3>
                <p className="max-w-[34rem] text-lg text-pretty md:mt-2">
                  {technologies.layers[layer]}
                </p>
              </div>
              <div className="mt-6 md:mt-8 lg:mt-[calc(var(--band-peek)+0.5rem)]">
                <ul
                  aria-label={`${technologies.listLabel} ${layers[layer]}`}
                  className="flex flex-wrap gap-x-6 gap-y-3 md:gap-x-9 md:gap-y-5"
                >
                  {techByLayer[layer].map((tech) => (
                    <li
                      key={tech}
                      className="inline-flex items-center gap-2 font-display text-lg font-medium tracking-[-0.01em] md:gap-3 md:text-[1.625rem]"
                    >
                      <TechIcon name={tech} className="h-5 w-5 shrink-0 md:h-6 md:w-6" />
                      {tech}
                    </li>
                  ))}
                </ul>
                {otherTechByLayer[layer].length > 0 && (
                  <p className="mt-5 md:mt-6">
                    {technologies.others}: {otherTechByLayer[layer].join(", ")}
                  </p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
