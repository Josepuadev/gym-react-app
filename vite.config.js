// defineConfig solo sirve para que el editor te autocomplete las opciones
import { defineConfig } from 'vite'
// Plugin oficial de React para Vite: entiende JSX y recarga al guardar
import react from '@vitejs/plugin-react'
// Plugin de Tailwind v4: genera solo las clases que usas
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    // Los plugins amplían lo que Vite sabe hacer
    plugins: [
        react(),
        tailwindcss(),
    ],
})