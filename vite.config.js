// vite.config.js
    import { defineConfig } from 'vite'
    import react from '@vitejs/plugin-react'
    import tailwindcss from '@tailwindcss/vite'
import flowbiteReact from "flowbite-react/plugin/vite";

    export default defineConfig({
      plugins: [react(), // Add the Tailwind CSS plugin here
      tailwindcss(), flowbiteReact()],
    })