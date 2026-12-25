import type { ComponentType, CSSProperties, MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { AppWindow, Layers, Moon, Send, Sun, UserRound } from "lucide-react";
import { buttonClasses } from "@/components/ui/button-styles";
import { profile, type SectionId } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/useActiveSection";
import { languages, useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import { useTheme } from "@/theme/ThemeProvider";
import { LogoMark } from "./LogoMark";
import { scrollToSection } from "./internalNavigation";

const headerNav: SectionId[] = ["projetos", "sobre", "tecnologias"];

const dockNav: { id: SectionId; icon: ComponentType<{ className?: string }> }[] = [
  { id: "projetos", icon: AppWindow },
  { id: "sobre", icon: UserRound },
  { id: "tecnologias", icon: Layers },
  { id: "contato", icon: Send },
];

const pillPosition = (index: number, count: number) =>
  ({
    "--active": Math.max(index, 0),
    "--count": count,
    opacity: index < 0 ? 0 : 1,
  }) as CSSProperties;

function LanguageToggle() {
  const { language, messages } = useLanguage();

  return (
    <div role="group" aria-label={messages.header.languageLabel} className="flex items-center">
      {languages.map((item) => {
        const active = item.code === language;
        return (
          <Link
            key={item.code}
            to="/{-$locale}"
            params={{ locale: item.locale }}
            activeOptions={{ exact: true }}
            replace
            resetScroll={false}
            lang={item.code}
            hrefLang={item.code}
            title={item.name}
            aria-label={`${item.shortLabel}, ${item.name}`}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-sm font-semibold transition-[color,opacity] duration-150 active:opacity-60",
              active
                ? "text-foreground underline decoration-signal decoration-2 underline-offset-[6px]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.shortLabel}
          </Link>
        );
      })}
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { messages } = useLanguage();
  const label = theme === "dark" ? messages.header.lightMode : messages.header.darkMode;

  return (
    <button
      type="button"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-foreground/6 hover:text-foreground active:scale-95"
    >
      <span className="icon-swap" aria-hidden>
        <Sun data-active={theme === "dark"} />
        <Moon data-active={theme === "light"} />
      </span>
    </button>
  );
}

export function Header() {
  const { messages } = useLanguage();
  const [active, goTo] = useActiveSection();
  const { nav, navLabel, cta } = messages.header;

  const navigate = (event: MouseEvent<HTMLElement>, id: SectionId) => {
    goTo(id);
    scrollToSection(event, id);
  };

  return (
    <>
      <header className="site-header on-abyss z-40 bg-background text-foreground pt-[env(safe-area-inset-top,0px)] md:sticky md:top-0">
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
          <a
            href="#inicio"
            onClick={(event) => navigate(event, "inicio")}
            translate="no"
            className="group/logo inline-flex min-h-11 items-center shrink-0 gap-2.5 font-display text-xl font-semibold tracking-tight whitespace-nowrap transition-opacity duration-150 active:opacity-60"
          >
            <LogoMark className="h-7 w-7" />
            {profile.name}
          </a>

          <nav aria-label={navLabel} className="ml-auto hidden md:block">
            <ul className="relative grid auto-cols-fr grid-flow-col">
              <li
                aria-hidden
                className="nav-pill rounded-xl bg-foreground/8"
                style={pillPosition(headerNav.indexOf(active), headerNav.length)}
              />
              {headerNav.map((id) => (
                <li key={id} className="relative">
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    onClick={(event) => navigate(event, id)}
                    className={cn(
                      "flex min-h-11 items-center justify-center rounded-xl px-4 text-base font-medium lg:px-5 transition-[color,opacity] duration-150 active:opacity-60",
                      active === id
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center md:gap-1">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href="#contato"
              aria-current={active === "contato" ? "location" : undefined}
              onClick={(event) => navigate(event, "contato")}
              className={buttonClasses("primary", "sm", "ml-3 hidden md:inline-flex")}
            >
              {cta}
            </a>
          </div>
        </div>
      </header>

      {/* Na abertura o dock cobriria o retrato; ele entra quando a rolagem passa dela. */}
      <nav
        aria-label={navLabel}
        inert={active === "inicio"}
        className="dock on-abyss p-1.5 md:hidden"
      >
        <ul className="relative grid grid-cols-4">
          <li
            aria-hidden
            className={cn(
              "nav-pill rounded-[0.875rem]",
              active === "contato" ? "bg-signal" : "bg-white/15",
            )}
            style={pillPosition(
              dockNav.findIndex((item) => item.id === active),
              dockNav.length,
            )}
          />
          {dockNav.map(({ id, icon: Icon }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={(event) => navigate(event, id)}
                className={cn(
                  "flex min-h-13 flex-col items-center justify-center gap-1 rounded-[0.875rem] text-[0.8125rem] leading-none font-medium transition-[color,transform] duration-150 select-none active:scale-95",
                  active !== id && (id === "contato" ? "text-signal" : "text-abyss-muted"),
                  active === id && (id === "contato" ? "text-signal-foreground" : "text-white"),
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                {nav[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
