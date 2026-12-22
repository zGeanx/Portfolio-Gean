import { useCallback, useEffect, useRef, useState } from "react";
import { sectionIds, type SectionId } from "@/data/portfolio";

/** Seção visível no meio da tela. Durante uma rolagem iniciada por clique, mantém o destino. */
export function useActiveSection() {
  const [active, setActive] = useState<SectionId>("inicio");
  const locked = useRef(false);
  const release = useRef<ReturnType<typeof setTimeout>>(null);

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

    const unlock = () => {
      locked.current = false;
    };
    window.addEventListener("scrollend", unlock);

    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", unlock);
      if (release.current) clearTimeout(release.current);
    };
  }, []);

  const goTo = useCallback((id: SectionId) => {
    setActive(id);
    locked.current = true;
    if (release.current) clearTimeout(release.current);
    release.current = setTimeout(() => {
      locked.current = false;
    }, 1400);
  }, []);

  return [active, goTo] as const;
}
