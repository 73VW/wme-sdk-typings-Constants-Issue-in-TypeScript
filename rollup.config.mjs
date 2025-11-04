import typescript from "@rollup/plugin-typescript";
import { defineConfig } from "rollup";

export default defineConfig({
  input: "main.user.ts",
  output: {
    file: "dist/main.user.js",
    format: "iife",
    name: "WmeScript",
    sourcemap: "inline",
  },
  plugins: [
    typescript()
  ],
});
