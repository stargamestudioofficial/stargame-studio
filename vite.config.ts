// @lovable.dev/vite-tanstack-config already includes TanStack Start, React, Tailwind,
// tsConfigPaths, and Nitro. When deploying on Vercel, enable Nitro's Vercel preset automatically.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  ...(process.env["VERCEL"] ? { nitro: { preset: "vercel" } } : {}),
  tanstackStart: {
    server: { entry: "server" },
  },
});
