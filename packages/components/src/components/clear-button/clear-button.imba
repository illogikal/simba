# All of the ClearButton's styles: Spectrum's clear button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './clear-button.styles'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
# a clear button presses like every other button of ours
import '../../lib/press.styles'
import { ClearButtonStore } from './clear-button.store'
import { connectStore } from '../../lib/store-tag'

export * from './clear-button.store'

# Spectrum clear button: the little round cross that empties a field, dismisses a tag, or takes
# a picture back out of an upload. Its own data lives in a ClearButtonStore
# (clear-button.store.imba).
#
#   <ClearButton @click=(do field.clear!)>
#   <ClearButton label='Clear search' size='S'>
#   <ClearButton treatment='overBackground'>     # sitting on a picture
#   <ClearButton store=myStore>
#
# It is a real `<button>`, so Enter and Space work without anything being rebuilt here, and the
# cross is drawn rather than taken from an icon set: Spectrum colours it but ships no drawing.
export tag ClearButton
	get button
		$button

	def focus
		$button.focus!

	<self.spectrum-ClearButton-host>
		<button$button.spectrum-ClearButton.spectrum-Pressable
			.{store.sizeClass}
			.{store.treatmentClass}
			.spectrum-ClearButton--quiet=store.quiet
			.is-disabled=store.disabled
			type='button'
			disabled=store.disabled
			ariaLabel=store.label
		>
			<span.spectrum-ClearButton-fill>
				# Spectrum's own cross, from the UI icon set.
				<svg.spectrum-ClearButton-icon.spectrum-UIIcon.{store.crossClass}
					viewBox=uiIconBox(store.crossName)
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon(store.crossName)
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
connectStore(ClearButton, ClearButtonStore)
