# All of the ClearButton's styles: Spectrum's clear button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './clear-button.styles'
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

	<self.isn-ClearButton>
		<button$button.spectrum-ClearButton.isn-Pressable
			.{store.sizeClass}
			.{store.treatmentClass}
			.spectrum-ClearButton--quiet=store.quiet
			.is-disabled=store.disabled
			type='button'
			disabled=store.disabled
			ariaLabel=store.label
		>
			<span.spectrum-ClearButton-fill>
				<svg.spectrum-ClearButton-icon
					viewBox='0 0 12 12'
					fill='none'
					stroke='currentColor'
					stroke-width='1.5'
					stroke-linecap='round'
					focusable='false'
					aria-hidden='true'
				>
					<path d='M3 3l6 6M9 3l-6 6'>

connectStore(ClearButton, ClearButtonStore)
