# All of the PickerButton's styles: Spectrum's picker-button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './picker-button.styles'
import '../../lib/press.styles'
import { PickerButtonStore } from './picker-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './picker-button.store'

# Spectrum picker button: the little button on the end of a field that opens whatever the field
# chooses from — a combo box's list, a date picker's calendar, a picker's menu. Its own data
# lives in a PickerButtonStore (picker-button.store.imba).
#
#   <PickerButton open=showing @click=toggle>
#   <PickerButton icon='Calendar' size='L' position='right'>
#   <PickerButton label='Add' icon='ChevronDown' position='standalone'>
#
# A button joined to a field says nothing to a screen reader beyond "show options": the field
# next to it is what is read, and a second name on the button only repeats it. Inside a combo
# box the button is not even in the tab order — the field takes the keyboard, and the arrow
# keys open the list — which is what `focusable: no` is for.
export tag PickerButton
	# Classes for the <button> element. A class written on the tag lands on the host, which is
	# `display: contents`; a field whose own CSS styles the button — Spectrum's
	# `.spectrum-Combobox-button`, `.spectrum-DatePicker-button` — wants it on the button.
	prop buttonClass = ''

	# the <button> element itself, for a field that wants to focus or measure it
	get button
		$button

	def focus
		$button and $button.focus!

	def render
		<self.spectrum-PickerButton-host>
			<button$button.spectrum-PickerButton.spectrum-Pressable.{store.sizeClass} .{store.positionClass}=store.positionClass .{store.contentClass} .{store.roundedClass}=store.roundedClass .{buttonClass}=buttonClass
				.spectrum-PickerButton--quiet=store.quiet
				.is-open=store.open
				.is-invalid=store.invalid
				type='button'
				disabled=store.disabled
				tabIndex=(store.focusable ? '0' : '-1')
				ariaHidden=(store.focusable ? null : 'true')
				ariaExpanded=(store.focusable ? (store.open ? 'true' : 'false') : null)
				ariaLabel=(store.ariaLabel or null)
			>
				<div.spectrum-PickerButton-fill>
					if store.label
						<span.spectrum-PickerButton-label> store.label
					# The chevron is Spectrum's own UI icon, which ships with the library: a
					# field's arrow arriving a moment after the field does not read as one
					# control. Any other name is a workflow icon, which the Icon fetches.
					if store.drawnIcon == 'chevron'
						<svg.spectrum-PickerButton-icon.spectrum-PickerButton-mark.spectrum-UIIcon.spectrum-UIIcon-ChevronDown100
							viewBox=uiIconBox('ChevronDown100')
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronDown100')
								<path d=part.d transform=part.transform
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
					elif store.drawnIcon == 'calendar'
						<Icon.spectrum-PickerButton-icon.spectrum-PickerButton-mark
							name='Calendar'
							size=store.size
							decorative=yes
						>
					else
						<Icon.spectrum-PickerButton-icon name=store.icon size=store.size>

connectStore(PickerButton, PickerButtonStore)
