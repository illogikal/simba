# All of the InFieldButton's styles: Spectrum's in-field button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './in-field-button.styles'
# an in-field button presses like every other button of ours
import '../../lib/press.styles'
import { InFieldButtonStore } from './in-field-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

export * from './in-field-button.store'

# Spectrum in-field button: the button joined to the end of a field — the chevron that opens a
# picker, the two halves of a stepper, the eye that shows a password. Its own data lives in an
# InFieldButtonStore (in-field-button.store.imba).
#
#   <InFieldButton label='Show the list' @click=(do list.open!)>
#   <InFieldButton icon='ChevronUp' position='top' label='Add one'>
#   <InFieldButton icon='ChevronDown' position='bottom' label='Take one away'>
#   <InFieldButton store=myStore>
#
# It is a real `<button>`, so Enter and Space work without anything being rebuilt here.
export tag InFieldButton
	get button
		$button

	def focus
		$button.focus!

	<self.spectrum-InFieldButton>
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

connectStore(InFieldButton, InFieldButtonStore)
