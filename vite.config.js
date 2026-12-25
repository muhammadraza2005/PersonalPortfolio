import { defineConfig } from 'vite';
import { renderProjects } from './src/projects.js';

export default defineConfig({
  plugins: [
    {
      name: 'render-projects',
      transformIndexHtml: { order: 'pre', handler: (html) => html.replace('<!--projects-->', () => renderProjects()) },
    },
  ],
});
