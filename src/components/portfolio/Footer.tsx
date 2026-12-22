import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { useLanguage } from "@/i18n/LanguageProvider";
import { scrollToSection } from "./internalNavigation";

export function Footer() {
  const { messages } = useLanguage();
  const { footer } = messages;

  return (
    <footer className="on-abyss bg-abyss pb-[calc(6.5rem+env(safe-area-inset-bottom,0px))] text-abyss-foreground md:pb-0">
      <div className="shell">
        <div className="flex flex-col gap-3 border-t border-abyss-border py-7 md:flex-row md:items-center md:justify-between md:py-9">
          <p className="text-base text-abyss-muted">
            <strong className="font-display text-lg font-semibold text-abyss-foreground">
              {profile.name}
            </strong>
            <span className="mt-1 block md:mt-0 md:ml-4 md:inline">{footer.tagline}</span>
          </p>
          <a
            href="#inicio"
            onClick={(event) => scrollToSection(event, "inicio")}
            className="link-line inline-flex min-h-11 items-center gap-2 self-start font-semibold md:self-auto"
          >
            {footer.backToTop}
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
