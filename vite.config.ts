import tailwindcss from "@tailwindcss/vite";
import { newsPlugin } from "./news-plugin";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL(".", import.meta.url));

/** Vite がエントリ CSS の link を module スクリプトの後に出すため FOUC になるのを防ぎ、アプリ CSS を先に読み込む。 */
function cssBeforeAppScript(): Plugin {
  return {
    name: "css-before-app-script",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        const stylesheet = /[ \t]*<link rel="stylesheet"[^>]*href="\/assets\/[^"]+"[^>]*>\n?/g;
        const links: string[] = [];
        const withoutLinks = html.replace(stylesheet, (tag) => {
          links.push(tag.trim());
          return "";
        });

        const scriptStart = withoutLinks.indexOf('<script type="module"');
        if (scriptStart === -1 || links.length === 0) return html;

        return (
          withoutLinks.slice(0, scriptStart) +
          links.join("\n    ") +
          "\n    " +
          withoutLinks.slice(scriptStart)
        );
      },
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [tailwindcss(), cssBeforeAppScript(), newsPlugin(root)],
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, "index.html"),
        productsIndex: resolve(root, "products/index.html"),
        productIryx: resolve(root, "products/iryx.html"),
        productEiviz: resolve(root, "products/eiviz.html"),
        productOmtTools: resolve(root, "products/omt-tools.html"),
        productVmixUtility: resolve(root, "products/vmix-utility.html"),
        productStreamDeck: resolve(root, "products/streamdeck.html"),
        productSrtUriGenerator: resolve(root, "products/srt-uri-generator.html"),
        productStageTimer: resolve(root, "products/stagetimer.html"),
        partnersIndex: resolve(root, "partners/index.html"),
        membersIndex: resolve(root, "members/index.html"),
        contactIndex: resolve(root, "contact/index.html"),
        newsIndex: resolve(root, "news/index.html"),
        wikiIndex: resolve(root, "wiki/index.html"),
        wikiMultiview: resolve(root, "wiki/multiview.html"),
        wikiPresets: resolve(root, "wiki/presets.html"),
        wikiAutomation: resolve(root, "wiki/automation.html"),
      },
    },
  },
});
