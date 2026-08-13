import { defineConfig } from "vite";
import { intlayer } from "vite-intlayer";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [solid(), intlayer()],
});
