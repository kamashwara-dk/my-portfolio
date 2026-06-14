import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@constants": path.resolve(__dirname, "./src/constants"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@hoc": path.resolve(__dirname, "./src/hoc"),
    },
  },
  build: {
    // Raise the warning threshold — Three.js bundles are inherently large
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks: {
          // Split Three.js and related into its own chunk
          "three-vendor": ["three", "@react-three/fiber", "@react-three/drei", "maath"],
          // Split framer-motion separately
          "framer-vendor": ["framer-motion"],
          // Split React core
          "react-vendor": ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
});
