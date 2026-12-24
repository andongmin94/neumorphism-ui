import tailwindcss from "@tailwindcss/vite";
import press from "fumapress/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    press(),
    tailwindcss(),
    {
      name: "noto-woff2",
      enforce: "pre",
      transform(css, id) {
        if (!id.endsWith("/@fontsource/noto-sans-sc/500.css")) return;
        // Keep Fontsource's unicode ranges, omit the legacy WOFF fallback.
        return css.replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g, "");
      },
    },
  ],
  build: { license: { fileName: "third-party-licenses.md" } },
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@base-ui/react"],
  },
});
