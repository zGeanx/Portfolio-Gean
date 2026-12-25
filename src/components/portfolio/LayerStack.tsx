import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { layerIds, type LayerId, type StackFaces } from "@/data/portfolio";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { TechIcon } from "./TechIcon";

const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** Cantos esquerdo e direito da placa projetada, relativos ao centro (em `--u`). */
const guideCorners = [
  { dx: -37.3, dy: 2.1 },
  { dx: 37.3, dy: -2.1 },
];

/** Linha do tempo de uma requisição (ms): desce pelas camadas e volta com a resposta. */
const portStarts = [0, 640, 1280, 1920];
const downStarts = [200, 840, 1480];
const upStarts = [3440, 2880, 2320];

function SlabFace({
  layer,
  faces,
  imageAlt,
}: {
  layer: LayerId;
  faces: StackFaces;
  imageAlt: string;
}) {
  if (layer === "interface") {
    return (
      <img
        src={faces.image}
        srcSet={faces.imageSrcSet}
        // A placa é ampliada por transform; o navegador não enxerga esse tamanho sozinho.
        sizes="(min-width: 768px) 41rem, 78vw"
        alt={imageAlt}
        width={faces.imageSize[0]}
        height={faces.imageSize[1]}
        loading="lazy"
        decoding="async"
      />
    );
  }

  let content: ReactNode;
  if (layer === "api") {
    content = (
      <div className="slab-routes">
        {faces.routes.map(([method, path]) => (
          <span key={method + path}>
            <b>{method}</b>
            {path}
          </span>
        ))}
      </div>
    );
  } else if (layer === "data") {
    content = (
      <div className="slab-tables">
        {faces.tables.map((table) => (
          <div key={table.name} className="slab-table">
            <span>{table.name}</span>
            {table.columns.map((column) => (
              <span key={column}>{column}</span>
            ))}
          </div>
        ))}
      </div>
    );
  } else {
    content = (
      <div className="slab-host">
        {faces.platforms.map((platform) => (
          <TechIcon key={platform} name={platform} className="shrink-0" />
        ))}
        {faces.host}
      </div>
    );
  }

  return (
    <div className="slab-content" aria-hidden translate="no">
      {content}
    </div>
  );
}

type LayerStackProps = {
  faces: StackFaces;
  imageAlt: string;
  open: boolean;
  activeLayer?: LayerId | null;
  className?: string;
};

/**
 * Vista explodida de uma aplicação: a tela e, por baixo dela, API, dados e deploy.
 * Fechada mostra a tela de frente; aberta separa as camadas em isometria.
 */
export function LayerStack({
  faces,
  imageAlt,
  open,
  activeLayer = null,
  className,
}: LayerStackProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // A requisição só percorre as camadas com a pilha aberta e na tela.
  useEffect(() => {
    if (!open || !visible || prefersReducedMotion()) {
      setPulsing(false);
      return;
    }
    const timer = setTimeout(() => setPulsing(true), 900);
    return () => clearTimeout(timer);
  }, [open, visible]);

  return (
    <div
      ref={rootRef}
      className={cn("stack", className)}
      data-open={open}
      data-active={activeLayer ?? undefined}
    >
      <div className="stack-scene">
        {layerIds.map((layer, index) => (
          <div key={layer} className="slab" data-layer={layer} style={vars({ "--i": index })}>
            <div className="slab-body">
              <div className="slab-face">
                <SlabFace layer={layer} faces={faces} imageAlt={imageAlt} />
              </div>
            </div>
          </div>
        ))}

        <div aria-hidden>
          {[0, 1, 2].flatMap((index) =>
            guideCorners.map(({ dx, dy }) => (
              <span
                key={`${index}-${dx}`}
                className="stack-guide"
                style={vars({ "--i": index, "--dx": dx, "--dy": dy })}
              />
            )),
          )}
          {pulsing && (
            <>
              {portStarts.map((start, index) => (
                <span
                  key={`port-${start}`}
                  className="stack-port"
                  data-on-signal={index === 2 || undefined}
                  style={vars({ "--i": index, "--start": start })}
                />
              ))}
              {downStarts.map((start, index) => (
                <span
                  key={`down-${start}`}
                  className="stack-pulse"
                  data-direction="down"
                  style={vars({ "--i": index, "--start": start })}
                />
              ))}
              {upStarts.map((start, index) => (
                <span
                  key={`up-${start}`}
                  className="stack-pulse"
                  data-direction="up"
                  style={vars({ "--i": index, "--start": start })}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
