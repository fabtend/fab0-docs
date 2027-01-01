// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.fab0.dev',
	integrations: [
		starlight({
			title: 'Faboo docs',
			description: 'How to use Faboo: install it, get a line, run it with Claude, and read the report.',
			logo: {
				light: './src/assets/logo-light.svg',
				dark: './src/assets/logo-dark.svg',
				alt: 'Faboo',
			},
			favicon: '/favicon.svg',
			head: [
				{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
				{ tag: 'link', attrs: { rel: 'manifest', href: '/site.webmanifest' } },
			],
			social: [
				{ icon: 'external', label: 'fab0.dev', href: 'https://fab0.dev' },
				{ icon: 'github', label: 'These docs on GitHub', href: 'https://github.com/fabtend/fab0-docs/' },
			],
			customCss: [
				'@fontsource-variable/outfit',
				'@fontsource-variable/roboto',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/brand.css',
			],
			sidebar: [
				{ label: 'Start here', items: [{ label: 'Quickstart', slug: 'quickstart' }] },
				{ label: 'Understand Faboo', items: [{ label: 'Concepts', slug: 'concepts' }] },
			],
		}),
	],
});
