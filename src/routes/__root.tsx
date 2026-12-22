import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

import displayFont from "@fontsource-variable/funnel-display/files/funnel-display-latin-wght-normal.woff2?url";
import bodyFont from "@fontsource-variable/funnel-sans/files/funnel-sans-latin-wght-normal.woff2?url";
import appCss from "../styles.css?url";
import { LogoMark } from "@/components/portfolio/LogoMark";
import { buttonClasses } from "@/components/ui/button-styles";
import { profile } from "@/data/portfolio";
import { themeColors, themeStorageKey } from "@/theme/theme-config";

const themeBootstrapScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});var k=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;d.classList.toggle("dark",k);d.style.colorScheme=k?"dark":"light";var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",k?${JSON.stringify(themeColors.dark)}:${JSON.stringify(themeColors.light)})}}catch(e){}})();`;

function StatusPage({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-dvh items-center bg-background">
      <div className="shell max-w-2xl py-20">
        <LogoMark className="h-14 w-14" />
        <h1 className="display mt-7 text-[clamp(2.5rem,8vw,4.5rem)]">{title}</h1>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">{text}</p>
        <div className="mt-9 flex flex-wrap gap-3">{children}</div>
      </div>
    </main>
  );
}

function NotFoundComponent() {
  return (
    <StatusPage
      title="Página não encontrada."
      text="Este endereço não existe ou foi alterado. Volte ao início para conhecer meus projetos."
    >
      <Link to="/" className={buttonClasses("primary")}>
        Voltar ao início
      </Link>
    </StatusPage>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <StatusPage
      title="Não foi possível carregar a página."
      text="Tente novamente ou volte ao início para continuar navegando."
    >
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className={buttonClasses("primary")}
      >
        Tentar novamente
      </button>
      <a href="/" className={buttonClasses("outline")}>
        Voltar ao início
      </a>
    </StatusPage>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: themeColors.light },
      { name: "color-scheme", content: "light dark" },
      { title: `${profile.name} | ${profile.role}` },
      { name: "author", content: profile.name },
      { property: "og:site_name", content: profile.brand },
    ],
    links: [
      ...[displayFont, bodyFont].map((href) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href,
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    scripts: [{ children: themeBootstrapScript }],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
