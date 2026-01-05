import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    
    plugins: [
        laravel({
            input: [ 'resources/js/app.jsx','Modules/Landing/resources/js/App.tsx',],
            refresh: true,
        }),
        react(),
    ],
    server: {
        host: true,
        port: 5173,
        strictPort: true,
        hmr: {
            host: 'erp.project-erp.local',
            protocol: 'ws',
            port: 5173,
        },
        watch: {
            usePolling: true,
        },
        cors:true,
    },
});
