# All of the Icon's styles: Spectrum's icon CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './icon.styles'
import { IconStore } from './icon.store'
import { connectStore, watchStore, unwatchStore } from '../../lib/store-tag'

export * from './icon.store'
export { loadIcon, loadIconNames, setIconBaseUrl, isIconName } from './icon-loader'

# A Spectrum workflow icon by name, drawn with currentColor. Its data lives in an
# IconStore (icon.store.imba): <Icon name='Edit' size='M'> or <Icon store=my_icon>.
export tag Icon
	def createStore
		IconStore.create!

	def mount
		watchStore(self, do imba.commit!)

	def unmount
		unwatchStore(self)

	def load
		await store.load!
		imba.commit!

	def render
		load! if store.needs_load
		<self.isn-Icon.spectrum-Icon.spectrum-Icon--size{store.size}
			.isn-Icon--flipRtl=store.flip_rtl
			role=(store.decorative ? null : 'img')
			ariaLabel=(store.label or null)
			ariaHidden=(store.decorative ? 'true' : null)
		>
			if store.svg
				<svg viewBox=store.svg.viewBox focusable='false' innerHTML=store.svg.body>

connectStore(Icon, IconStore)
