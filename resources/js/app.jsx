import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const pages = import.meta.glob([
    '/Modules/*/resources/js/Pages/**/*.tsx',
    '/Modules/*/resources/js/Pages/**/*.jsx',
]);
createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: name => {
        const page = pages[`/Modules/${name}`]
            || pages[`/Modules/${name}.tsx`]
            || pages[`/Modules/${name}.jsx`];

        if (!page) {
            console.error("Page not found:", name);
        }

        return page();
    },
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4B5563',
    },
});
