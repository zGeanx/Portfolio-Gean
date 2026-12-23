import { CodeXml, ServerCog } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCloudflare,
  SiCloudflarepages,
  SiCloudflareworkers,
  SiDjango,
  SiDocker,
  SiFlask,
  SiGit,
  SiHono,
  SiJsonwebtokens,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRender,
  SiShadcnui,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
  SiVite,
  SiZod,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

type IconComponent = IconType | typeof CodeXml;

const techIcons: Record<string, IconComponent> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  "TanStack Start": SiTanstack,
  TypeScript: SiTypescript,
  Vite: SiVite,
  "Tailwind CSS": SiTailwindcss,
  "shadcn/ui": SiShadcnui,
  Python: SiPython,
  "Node.js": SiNodedotjs,
  Django: SiDjango,
  "Django REST Framework": ServerCog,
  Flask: SiFlask,
  "REST API": TbApi,
  JWT: SiJsonwebtokens,
  PostgreSQL: SiPostgresql,
  SQLite: SiSqlite,
  "Cloudflare D1": SiCloudflare,
  Docker: SiDocker,
  Supabase: SiSupabase,
  "Cloudflare Workers": SiCloudflareworkers,
  "Cloudflare Pages": SiCloudflarepages,
  Render: SiRender,
  Git: SiGit,
  Hono: SiHono,
  Zod: SiZod,
};

export function TechIcon({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: string;
  className?: string;
}) {
  const Icon: IconComponent = techIcons[name] ?? CodeXml;
  return <Icon className={className} aria-hidden />;
}
