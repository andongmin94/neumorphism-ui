import tailwindcss from "@tailwindcss/vite";
import press from "fumapress/vite";
import { defineConfig } from "vite";

export default defineConfig({
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                { name: "react", test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
                {
                  name: "navigation",
                  test: /[\\/]@base-ui[\\/]react[\\/](navigation-menu|dialog|popover|collapsible)[\\/]/,
                },
                {
                  name: "docs-shell",
                  test: /[\\/]components[\\/]docs[\\/](site-shell|component-example|docs-toc|copy-button)\.tsx$/,
                },
              ],
            },
          },
        },
      },
    },
  },
  plugins: [press(), tailwindcss()],
  build: { license: { fileName: "third-party-licenses.md" } },
  resolve: {
    tsconfigPaths: true,
    dedupe: ["react", "react-dom", "@base-ui/react"],
  },
});
