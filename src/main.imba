# Browser entry of the docs site (bundled by tools/build.ts into public/assets/app.js).
import './theme/theme'
import { theme } from './theme/theme-store'
import './app'

theme.apply!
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
