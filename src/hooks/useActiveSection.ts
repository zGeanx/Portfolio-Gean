import { useCallback, useEffect, useRef, useState } from "react";
import { sectionIds, type SectionId } from "@/data/portfolio";

function sectionInView() {
  const line = window.innerHeight * 0.45;
  return sectionIds.find((id) => {
    const box = document.getElementById(id)?.getBoundingClientRect();
    return box && box.top <= line && box.bottom > line;
  });
}

/** Seção visível no meio da tela. Durante uma rolagem iniciada por clique, mantém o destino. */
export function useActiveSection() {
  const [active, setActive] = useState<SectionId>("inicio");
  const locked = useRef(false);
  const release = useRef<ReturnType<typeof setTimeout>>(null);

  // Relê a posição: a rolagem pode ter sido interrompida antes de chegar ao destino.
  const unlock = useCallback(() => {
    locked.current = false;
    const current = sectionInView();
    if (current) setActive(current);
  }, []);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        if (locked.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-45% 0px -54% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scrollend", unlock);

    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", unlock);
      if (release.current) clearTimeout(release.current);
    };
  }, [unlock]);

  const goTo = useCallback(
    (id: SectionId) => {
      setActive(id);
      locked.current = true;
      if (release.current) clearTimeout(release.current);
      release.current = setTimeout(unlock, 1400);
    },
    [unlock],
  );

  return [active, goTo] as const;
}
