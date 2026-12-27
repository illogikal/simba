# Browser entry of the docs site (bundled by tools/build.ts into public/assets/app-<hash>.js).
import { theme } from 'simba/theme'
import { registerIconSets } from 'simba/icon-sets'
# the saved theme overrides are applied as this module loads, so they are on every page and
# not only on the color studio where they are made
import './docs/theme-overrides.store'
import './app'
import { i18n, startLocale } from './i18n/index'

theme.apply!
# Lucide, Tabler and Phosphor, from this server rather than the CDN (server.ts serves them out
# of their npm packages): `<Icon name='lucide:rocket'>` works on every page
registerIconSets({ baseUrl: '/icon-sets' })
# and the animated spinners as `spinners:…`, a chunk of their own, so the Icon page can show one
import('simba/spinners').then do $1.registerSpinners!
# the visitor's language is fetched before the first render, so no English flashes first
await startLocale()
globalThis.document.documentElement.lang = i18n.locale
# A language change needs no hook here: `t` reads the store, and every page that shows text is
# `reactive`, so the change redraws what shows it.
imba.mount <app-root>

# Development: reload when tools/dev.ts rebuilds (server.ts sends the build id over SSE).
if process.env.NODE_ENV == 'development'
	const source = new globalThis.EventSource('/__dev')
	let first = null
	source.onmessage = do(e)
		if first == null
			first = e.data
		elif e.data != first
			globalThis.location.reload!
	source.onerror = do source.close! if source.readyState == 2
