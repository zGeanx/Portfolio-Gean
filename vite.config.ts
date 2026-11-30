import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

const serverEnvKeys = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"] as const;

export default defineConfig(({ command, mode }) => {
  // Apenas no servidor de desenvolvimento local: o Vite não repassa o .env para
  // o process.env do servidor. Em produção a chave é um Worker secret e nunca é
  // lida (nem gravada) durante o build.
  if (command === "serve") {
    const fileEnv = loadEnv(mode, process.cwd(), "");
    for (const key of serverEnvKeys) {
      const value = fileEnv[key];
      if (value && !process.env[key]) process.env[key] = value;
    }
  }

  return {
    plugins: [
      tailwindcss(),
      tsconfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      react(),
      ...(command === "build"
        ? [
            nitro({
              defaultPreset: "cloudflare-module",
            }),
          ]
        : []),
    ],
    resolve: {
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "use-sync-external-store/shim/with-selector",
      ],
    },
    server: {
      port: 8080,
    },
  };
});
