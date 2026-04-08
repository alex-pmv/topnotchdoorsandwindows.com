import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://topnotchdoorsandwindows.com",
  vite: {
    plugins: [tailwindcss()],
  },
});
