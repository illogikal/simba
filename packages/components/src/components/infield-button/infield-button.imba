# All of the InfieldButton's styles: Spectrum's infield button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './infield-button.styles'
# an infield button presses like every other button of ours
import '../../lib/press.styles'
import { InfieldButtonStore } from './infield-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

export * from './infield-button.store'

# Spectrum infield button: the button joined to the end of a field — the chevron that opens a
# picker, the two halves of a stepper, the eye that shows a password. Its own data lives in an
# InfieldButtonStore (infield-button.store.imba).
#
#   <InfieldButton label='Show the list' @click=(do list.open!)>
#   <InfieldButton icon='ChevronUp' position='top' label='Add one'>
#   <InfieldButton icon='ChevronDown' position='bottom' label='Take one away'>
#   <InfieldButton store=myStore>
#
# It is a real `<button>`, so Enter and Space work without anything being rebuilt here.
export tag InfieldButton
	get button
		$button

	def focus
		$button.focus!

	<self.spectrum-InfieldButton-host>
		<button$button.spectrum-InfieldButton.spectrum-Pressable
			.{store.sizeClass}
			.{store.positionClass}
			.spectrum-InfieldButton--quiet=store.quiet
			.is-disabled=store.disabled
			type='button'
			disabled=store.disabled
			ariaLabel=(store.label or null)
			# dashed, not `ariaControls`: that property name does not reflect, so the attribute
			# would never reach the element (packages/components/test/aria-names.test.ts)
			aria-controls=(store.controls or '')
		>
			<div.spectrum-InfieldButton-fill>
				<Icon.spectrum-InfieldButton-icon name=store.icon size=store.iconSize>

connectStore(InfieldButton, InfieldButtonStore)
