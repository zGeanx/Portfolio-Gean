import { createFileRoute, notFound } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Technologies } from "@/components/portfolio/Technologies";
import { scrollToSection } from "@/components/portfolio/internalNavigation";
import { Toaster } from "@/components/ui/sonner";
import { links, otherTechByLayer, profile, siteUrl, techByLayer } from "@/data/portfolio";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import {
  LanguageProvider,
  languages,
  messages,
  useLanguage,
  type Language,
} from "@/i18n/LanguageProvider";
import { ThemeProvider, useTheme } from "@/theme/ThemeProvider";

const languageUrl = (locale = "") => new URL(locale, siteUrl).href;

const languageFrom = (locale: string | undefined): Language => (locale === "en" ? "en" : "pt-BR");

function portfolioHead(language: Language) {
  const { title, description, role, ogLocale, socialImage } = messages[language].meta;
  const url = languageUrl(languages.find((item) => item.code === language)?.locale);
  const image = new URL(socialImage, siteUrl).href;
  const imageAlt = `${profile.name}, ${role}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: url },
      { property: "og:locale", content: ogLocale },
      ...languages
        .filter((item) => item.code !== language)
        .map((item) => ({
          property: "og:locale:alternate",
          content: messages[item.code].meta.ogLocale,
        })),
      { property: "og:image", content: image },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { property: "profile:first_name", content: "Gean" },
      { property: "profile:last_name", content: "Luca" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [
      { rel: "canonical", href: url },
      ...languages.map((item) => ({
        rel: "alternate",
        hrefLang: item.code,
        href: languageUrl(item.locale),
      })),
      { rel: "alternate", hrefLang: "x-default", href: siteUrl },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: role,
          url,
          image: new URL(profile.portrait, siteUrl).href,
          sameAs: [links.github, links.linkedin],
          affiliation: { "@type": "EducationalOrganization", name: profile.institution },
          knowsAbout: [techByLayer, otherTechByLayer].flatMap((group) =>
            Object.values(group).flat(),
          ),
          address: {
            "@type": "PostalAddress",
            addressLocality: profile.location.city,
            addressRegion: profile.location.region,
            addressCountry: profile.location.country,
          },
        }),
      },
    ],
  };
}

/** Uma rota só para `/` e `/en`: trocar de idioma não remonta a página nem apaga o formulário. */
export const Route = createFileRoute("/{-$locale}")({
  beforeLoad: ({ params }) => {
    if (params.locale !== undefined && params.locale !== "en") throw notFound();
  },
  head: ({ params }) => portfolioHead(languageFrom(params.locale)),
  component: Index,
});

function Index() {
  const { locale } = Route.useParams();

  return (
    <ThemeProvider>
      <LanguageProvider language={languageFrom(locale)}>
        <PortfolioPage />
      </LanguageProvider>
    </ThemeProvider>
  );
}

function PortfolioToaster() {
  const { theme } = useTheme();
  const isMobile = useIsMobile();

  return (
    <Toaster
      theme={theme}
      position={isMobile ? "top-center" : "bottom-center"}
      duration={4000}
      mobileOffset={{
        top: "max(16px, calc(env(safe-area-inset-top) + 8px))",
        bottom: "max(16px, env(safe-area-inset-bottom))",
      }}
    />
  );
}

function PortfolioPage() {
  const { messages } = useLanguage();
  useRevealOnScroll();

  return (
    <div className="min-h-dvh w-full bg-background">
      <a
        href="#conteudo"
        onClick={(event) => scrollToSection(event, "conteudo")}
        className="fixed top-3 left-3 z-[100] inline-flex min-h-11 -translate-y-24 items-center rounded-xl bg-signal px-4 font-semibold text-signal-foreground transition-transform focus-visible:translate-y-0"
      >
        {messages.skipLink}
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Technologies />
        <Contact />
      </main>
      <Footer />
      <PortfolioToaster />
    </div>
  );
}
