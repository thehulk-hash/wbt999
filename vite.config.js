import { defineConfig } from "vite";
import { resolve } from "path";
import fs from "fs/promises";
import { obfuscate } from "javascript-obfuscator";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      src: resolve(__dirname, "src"),
    },
    extensions: [".js", ".jsx"], // Ensure Vite resolves both .js and .jsx files
  },
  esbuild: {
    loader: "jsx",
    include: /src\/.*\.[tj]sx?$/, // Include TypeScript files if needed
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      plugins: [
        {
          name: "load-js-files-as-jsx",
          setup(build) {
            build.onLoad({ filter: /src\/.*\.js$/ }, async (args) => ({
              loader: "jsx",
              contents: await fs.readFile(args.path, "utf8"),
            }));
          },
        },
      ],
    },
  },
  build: {
    minify: "terser", // Use Terser for minification
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      mangle: true,
    },
    sourcemap: false,
    rollupOptions: {
      output: {
        plugins: [
          {
            name: "javascript-obfuscator-plugin",
            generateBundle(_, bundle) {
              for (const fileName of Object.keys(bundle)) {
                const chunk = bundle[fileName];
                if (chunk.type === "chunk" && chunk.code) {
                  const obfuscatedCode = obfuscate(chunk.code, {
                    compact: true,
                    controlFlowFlattening: false, // Disable for speed
                    deadCodeInjection: false,
                    debugProtection: false,
                    disableConsoleOutput: true,
                  }).getObfuscatedCode();
                  chunk.code = obfuscatedCode;
                }
              }
            },
          },
        ],
      },
    },
  },
  
});
