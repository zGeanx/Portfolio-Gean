import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { profile, sectionIds, type SectionId } from "@/data/portfolio";
import { languages, useLanguage } from "@/i18n/LanguageProvider";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { useTheme } from "@/theme/ThemeProvider";
import { scrollToSection } from "./internalNavigation";

const desktopNav: SectionId[] = ["sobre", "tecnologias", "projetos"];
const mobileNav: SectionId[] = ["sobre", "tecnologias", "projetos", "contato"];

function LanguageToggle({ large = false }: { large?: boolean }) {
  const { language, setLanguage, messages } = useLanguage();

  return (
    <div
      role="group"
      aria-label={messages.header.languageLabel}
      className={cn(
        "inline-flex items-center rounded-sm border border-border p-0.5 font-mono text-[11px] font-medium",
        large ? "p-0.5" : "h-9",
      )}
    >
      {languages.map((item) => {
        const active = item.code === language;
        return (
          <button
            key={item.code}
            type="button"
            lang={item.code}
            title={item.name}
            aria-pressed={active}
            onClick={() => setLanguage(item.code)}
            className={cn(
              "inline-flex items-center justify-center rounded-[2px] tracking-[0.12em] transition-colors duration-150",
              large ? "min-h-11 min-w-12 px-3" : "h-full min-w-9 px-2",
              active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.shortLabel}
          </button>
        );
      })}
    </div>
  );
}

function ThemeToggle({ large = false }: { large?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLanguage();
  const label = theme === "dark" ? messages.header.lightMode : messages.header.darkMode;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm border border-border text-muted-foreground transition-[color,border-color,transform] duration-150 hover:border-border-strong hover:text-foreground active:scale-95",
        large ? "h-11 w-11" : "h-9 w-9",
      )}
    >
      <span className="icon-swap" aria-hidden>
        <Sun className="h-4 w-4" data-active={theme === "dark"} />
        <Moon className="h-4 w-4" data-active={theme === "light"} />
      </span>
    </button>
  );
}

function useActiveSection() {
  const [active, setActive] = useState<SectionId>("inicio");

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return [active, setActive] as const;
}

export function Header() {
  const { messages } = useLanguage();
  const [open, setOpen] = useState(false);
  const [menuRendered, setMenuRendered] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [activeSection, setActiveSection] = useActiveSection();
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstMobileLink = useRef<HTMLAnchorElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout>>(null);

  const openMenu = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMenuClosing(false);
    setMenuRendered(true);
    setOpen(true);
    setHeaderHidden(false);
  }, []);

  const closeMenu = useCallback((immediate = false) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(false);
    document.body.style.overflow = "";
    if (immediate || prefersReducedMotion()) {
      setMenuClosing(false);
      setMenuRendered(false);
      return;
    }
    setMenuClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setMenuClosing(false);
      setMenuRendered(false);
    }, 200);
  }, []);

  useEffect(
    () => () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const isMobileViewport = window.matchMedia("(max-width: 767px)").matches;
      if (!isMobileViewport || prefersReducedMotion()) {
        setHeaderHidden((prev) => (prev ? false : prev));
        lastScrollY = y;
        return;
      }

      if (y < 80 || headerRef.current?.contains(document.activeElement)) {
        setHeaderHidden((prev) => (prev ? false : prev));
        lastScrollY = y;
        return;
      }

      const delta = y - lastScrollY;
      if (delta > 10 && y > 120) {
        setHeaderHidden((prev) => (prev ? prev : true));
        lastScrollY = y;
      } else if (delta < -6) {
        setHeaderHidden((prev) => (prev ? false : prev));
        lastScrollY = y;
      } else if (Math.abs(delta) > 2) {
        lastScrollY = y;
      }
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

  useEffect(() => {
    if (!open) return;
    firstMobileLink.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeMenu();
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu(true);
    };

    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open, closeMenu]);

  const navigate = (event: React.MouseEvent<HTMLElement>, id: SectionId) => {
    setActiveSection(id);
    closeMenu();
    scrollToSection(event, id);
  };

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: "scaleX(0)" }}
        className="pointer-events-none fixed inset-x-0 top-[env(safe-area-inset-top,0px)] z-[60] h-[2px] origin-left bg-primary md:hidden"
      />
      <header
        ref={headerRef}
        className={cn(
          "site-header sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md max-md:pt-[env(safe-area-inset-top,0px)] max-md:transition-transform max-md:duration-[250ms] max-md:ease-[var(--ease-out)]",
          headerHidden && !open && "max-md:-translate-y-full",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6">
          <a
            href="#inicio"
            onClick={(event) => navigate(event, "inicio")}
            translate="no"
            className="group inline-flex min-h-11 items-center gap-2.5"
          >
            <span
              aria-hidden
              className="grid h-8 w-8 place-items-center rounded-sm bg-foreground font-mono text-[11px] font-medium tracking-wider text-background transition-colors duration-200 group-hover:bg-primary group-hover:text-primary-foreground"
            >
              {profile.initials}
            </span>
            <span className="text-[15px] font-semibold tracking-tight">{profile.brand}</span>
          </a>

          <nav aria-label={messages.header.navLabel} className="ml-auto hidden md:block">
            <ul className="flex items-center gap-1">
              {desktopNav.map((id) => {
                const isActive = activeSection === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(event) => navigate(event, id)}
                      className={cn(
                        "relative inline-flex min-h-11 items-center px-3 text-sm transition-colors duration-150",
                        "after:absolute after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:bg-primary after:transition-transform after:duration-300 after:ease-out",
                        isActive
                          ? "text-foreground after:scale-x-100"
                          : "text-muted-foreground after:scale-x-0 hover:text-foreground",
                      )}
                    >
                      {messages.header.nav[id]}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href="#contato"
              aria-current={activeSection === "contato" ? "location" : undefined}
              onClick={(event) => navigate(event, "contato")}
              className={buttonClasses("primary", "sm", "ml-2 min-h-9 px-3.5")}
            >
              {messages.header.cta}
            </a>
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => (open ? closeMenu() : openMenu())}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? messages.header.closeMenu : messages.header.openMenu}
            className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center text-foreground transition-transform duration-150 active:scale-95 md:hidden"
          >
            <span className="icon-swap" aria-hidden>
              <Menu className="h-5 w-5" data-active={!open} />
              <X className="h-5 w-5" data-active={open} />
            </span>
          </button>
        </div>

        {menuRendered && (
          <div
            id="mobile-nav"
            data-state={menuClosing ? "closing" : "open"}
            className="mobile-nav-panel absolute inset-x-0 top-full z-50 flex h-[calc(100dvh-100%)] min-h-[calc(100dvh-var(--header-height))] flex-col justify-between overflow-y-auto overscroll-contain bg-background pb-[max(1rem,env(safe-area-inset-bottom,0px))] md:hidden"
          >
            <nav aria-label={messages.header.navLabel}>
              <ul className="shell flex flex-col py-3">
                {mobileNav.map((id, index) => {
                  const isActive = activeSection === id;
                  return (
                    <li
                      key={id}
                      style={{ "--stagger-delay": `${index * 35}ms` } as CSSProperties}
                      className="mobile-stagger-item border-b border-border"
                    >
                      <a
                        ref={index === 0 ? firstMobileLink : undefined}
                        href={`#${id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(event) => navigate(event, id)}
                        className={cn(
                          "tappable-mobile flex min-h-15 items-center justify-between gap-4 py-3 text-2xl font-semibold tracking-tight transition-colors active:text-primary",
                          isActive ? "text-primary" : "text-foreground",
                        )}
                      >
                        <span className="inline-flex items-center gap-3">
                          {isActive && (
                            <span
                              aria-hidden
                              className="h-5 w-0.5 shrink-0 rounded-full bg-primary"
                            />
                          )}
                          {messages.header.nav[id]}
                        </span>
                        <span
                          aria-hidden
                          className={cn(
                            "font-mono text-xs font-medium",
                            isActive ? "text-primary" : "text-muted-foreground",
                          )}
                        >
                          0{index + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div aria-hidden onClick={() => closeMenu()} className="min-h-8 flex-1" />

            <div
              style={{ "--stagger-delay": "140ms" } as CSSProperties}
              className="mobile-stagger-item shell flex items-center justify-between gap-4 border-t border-border py-4"
            >
              <LanguageToggle large />
              <ThemeToggle large />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
