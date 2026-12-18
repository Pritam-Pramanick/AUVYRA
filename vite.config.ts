import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const htmlPages = [
  'index.html',
  'products.html',
  'product-details.html',
  'categories.html',
  'brands.html',
  'search.html',
  'offers.html',
  'login.html',
  'register.html',
  'forgot-password.html',
  'account.html',
  'edit-profile.html',
  'addresses.html',
  'orders.html',
  'order-details.html',
  'cart.html',
  'wishlist.html',
  'checkout.html',
  'order-confirmation.html',
  'about.html',
  'contact.html',
  'privacy-policy.html',
  'terms.html',
  'return-policy.html',
  'visual-search.html',
  'beauty-studio.html',
  'admin/index.html',
  'admin/dashboard.html',
];

const rollupInput = Object.fromEntries(
  htmlPages.map((page) => [
    page.replace(/\.html$/, '').replace(/\//g, '_'),
    path.resolve(__dirname, page),
  ]),
);

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      // Copies src/assets and js/offline into dist/ and strips crossorigin from CSS links
      // so production builds resolve seamlessly across subfolders, Live Server, and file://.
      {
        name: 'auvyra-portable-export',
        apply: 'build',
        transformIndexHtml(html: string): string {
          return html.replace(/<link([^>]*?)\scrossorigin([^>]*?)>/gi, '<link$1$2>');
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const srcOffline = path.resolve(__dirname, 'js/offline');
          const distOffline = path.resolve(distDir, 'js/offline');
          if (fs.existsSync(distDir) && fs.existsSync(srcOffline)) {
            fs.cpSync(srcOffline, distOffline, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: rollupInput,
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
