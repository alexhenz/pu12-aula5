import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ["vue"],
          primevue: ["primevue/config", "primevue/button", "primevue/card", "primevue/dataview", "primevue/inputnumber", "primevue/confirmdialog", "primevue/tag", "primeicons/primeicons.css"],
          theme: ["@primevue/themes/aura"]
        }
      }
    }
  }
});
