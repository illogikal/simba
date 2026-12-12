# Browser entry of the docs site (bundled by tools/build.ts into public/assets/app-<hash>.js).
import { theme } from 'simba/theme'
import './app'
import { i18n, startLocale } from './i18n/index'

theme.apply!
# the visitor's language is fetched before the first render, so no English flashes first
await startLocale()
globalThis.document.documentElement.lang = i18n.locale
# a language change re-renders the whole site with the new texts
i18n.onChange do imba.commit!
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
