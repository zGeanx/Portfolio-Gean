import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { scrollToSection } from "./internalNavigation";

/** Botão flutuante de contato exibido no mobile entre o Hero e a seção Contato. */
export function FloatingContactCta() {
  const { messages } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!window.matchMedia("(max-width: 767px)").matches) {
        setVisible((prev) => (prev ? false : prev));
        return;
      }

      const heroEl = document.getElementById("inicio");
      const contactEl = document.getElementById("contato");
      const pastHero = heroEl ? heroEl.getBoundingClientRect().bottom < 80 : window.scrollY > 650;
      const beforeContact = contactEl
        ? contactEl.getBoundingClientRect().top > window.innerHeight * 0.82
        : true;
      const overlayOpen = document.body.style.overflow === "hidden";

      const nextVisible = pastHero && beforeContact && !overlayOpen;
      setVisible((prev) => (prev === nextVisible ? prev : nextVisible));
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <a
      href="#contato"
      onClick={(event) => scrollToSection(event, "contato")}
      aria-hidden={!visible || undefined}
      tabIndex={visible ? undefined : -1}
      className={cn(
        "tappable-mobile fixed right-[max(1rem,calc(env(safe-area-inset-right,0px)+1rem))] bottom-[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.75rem))] z-40 inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/20 bg-primary px-4 text-sm font-medium text-primary-foreground shadow-[0_10px_28px_-8px_rgb(0_0_0/0.55)] transition-[transform,opacity] duration-[250ms] ease-[var(--ease-out)] md:hidden",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-[calc(100%+1.5rem)] opacity-0",
      )}
    >
      <MessageSquare className="h-4 w-4 shrink-0" aria-hidden />
      {messages.header.cta}
    </a>
  );
}
