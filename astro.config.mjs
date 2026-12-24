// @ts-check
import { defineConfig, envField } from "astro/config";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  adapter: node({ mode: "standalone" }),
  env: {
    schema: {
      MONGODB_URI: envField.string({ context: "server", access: "secret" }),
    },
  },
});
