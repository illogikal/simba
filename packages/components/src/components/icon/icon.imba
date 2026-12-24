# All of the Icon's styles: Spectrum's icon CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './icon.styles'
import { IconStore } from './icon.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './icon.store'
export { loadIcon, loadIconNames, setIconBaseUrl, isIconName, preloadIcons } from './icon-loader'

# A Spectrum workflow icon by name, drawn with currentColor. Its data lives in an
# IconStore (icon.store.imba): <Icon name='Edit' size='M'> or <Icon store=myIcon>.
#
#   <Icon name='Delete' fill='var(--spectrum-negative-content-color-default)'>
#   <Icon iconSet='ui' name='ChevronDown100'>    # one of Spectrum's UI icons
#
# A UI icon is drawn from the compiled-in paths every component uses (never by hand), one per
# scale, and Spectrum's CSS shows the one the page is at.
export tag Icon
	def load
		await store.load!
		imba.commit!

	def render
		load! if store.needsLoad
		<self.spectrum-Icon.{store.sizeClass}
			.spectrum-UIIcon=store.isUi
			.spectrum-Icon--flipRtl=store.flipRtl
			role=(store.decorative ? null : 'img')
			ariaLabel=(store.label or null)
			ariaHidden=(store.decorative ? 'true' : null)
		>
			if store.isUi
				<svg viewBox=uiIconBox(store.name) focusable='false' style=store.fillStyle>
					for part in uiIcon(store.name)
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
			elif store.svg
				<svg viewBox=store.svg.viewBox focusable='false' innerHTML=store.svg.body style=store.fillStyle>

connectStore(Icon, IconStore)
