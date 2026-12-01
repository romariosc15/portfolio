import process from 'node:process';
import { defineConfig } from 'astro/config';

// The public URL, such as https://jaimesarmiento.dev, set when the site is published.
// Without it the build stays private: pages ask search engines not to index them and
// robots.txt disallows crawling, so local and preview builds never get indexed.
const site = process.env.SITE_URL || undefined;

export default defineConfig({ output: 'static', site });
