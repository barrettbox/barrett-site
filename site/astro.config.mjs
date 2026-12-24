// @ts-check
import { defineConfig } from "astro/config";

// Hosted on GitHub Pages at barrettbox.com.
// Marketing lives under /site/ so the apps hub can own /.
export default defineConfig({
  site: "https://barrettbox.com",
  base: "/site/",
  output: "static",
});
