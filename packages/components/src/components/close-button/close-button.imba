# All of the CloseButton's styles: Spectrum's close button CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './close-button.styles'
import '../../lib/press.styles'
import { CloseButtonStore } from './close-button.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './close-button.store'

# Spectrum close button: the cross that dismisses a dialog, a toast or an action bar. All of its
# data lives in a CloseButtonStore (close-button.store.imba):
#
#   <CloseButton @click=dismiss>                           # labelled "Close"
#   <CloseButton size='S' static='white' label='Dismiss'>  # on a coloured background
#
# It has no text of its own, so `label` is its accessible name. A click is an ordinary DOM
# event — the button does not decide what closes.
export tag CloseButton
	def render
		<self.spectrum-CloseButton-host>
			<button.spectrum-CloseButton.spectrum-Pressable.{store.sizeClass}.{store.staticClass}
				type='button'
				disabled=store.disabled
				ariaLabel=store.label
			>
				# Spectrum's CSS gives the cross its colour but never its size, so both are here,
				# and it is drawn with strokes so it stays even at every size.
				# Spectrum's own cross, from the UI icon set: the class it carries sizes it from the
				# cross token for this button's size, and the drawing holds both scales.
				<svg.spectrum-CloseButton-UIIcon.spectrum-UIIcon.{store.crossClass}
					viewBox=uiIconBox(store.crossName)
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon(store.crossName)
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
connectStore(CloseButton, CloseButtonStore)
