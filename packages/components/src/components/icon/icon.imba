# All of the Icon's styles: Spectrum's icon CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './icon.styles'
import { IconStore } from './icon.store'
import { connectStore } from '../../lib/store-tag'

export * from './icon.store'
export { loadIcon, loadIconNames, setIconBaseUrl, isIconName, preloadIcons } from './icon-loader'

# A Spectrum workflow icon by name, drawn with currentColor. Its data lives in an
# IconStore (icon.store.imba): <Icon name='Edit' size='M'> or <Icon store=myIcon>.
export tag Icon
	def load
		await store.load!
		imba.commit!

	def render
		load! if store.needsLoad
		<self.isn-Icon.spectrum-Icon.spectrum-Icon--size{store.size}
			.isn-Icon--flipRtl=store.flipRtl
			role=(store.decorative ? null : 'img')
			ariaLabel=(store.label or null)
			ariaHidden=(store.decorative ? 'true' : null)
		>
			if store.svg
				<svg viewBox=store.svg.viewBox focusable='false' innerHTML=store.svg.body>

connectStore(Icon, IconStore)
