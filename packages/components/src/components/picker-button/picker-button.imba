# All of the PickerButton's styles: Spectrum's picker-button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './picker-button.styles'
import '../../lib/press.styles'
import { PickerButtonStore } from './picker-button.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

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
		<self.isn-PickerButton>
			<button$button.spectrum-PickerButton.isn-Pressable.{store.sizeClass} .{store.positionClass}=store.positionClass .{store.contentClass} .{store.roundedClass}=store.roundedClass .{buttonClass}=buttonClass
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
					# The chevron and the calendar are drawn here rather than fetched: the
					# library's Icon loads a workflow icon by name over the network, and a
					# field's own arrow arriving a moment after the field does not read as one
					# control. Any other name is a workflow icon, which is fetched.
					if store.drawnIcon == 'chevron'
						<svg.spectrum-PickerButton-icon.isn-PickerButton-mark
							viewBox='0 0 10 10'
							width='10'
							height='10'
							fill='none'
							stroke='currentColor'
							stroke-width='1.5'
							stroke-linecap='round'
							stroke-linejoin='round'
							focusable='false'
							aria-hidden='true'
						>
							<path d='M2.5 4L5 6.5 7.5 4'>
					elif store.drawnIcon == 'calendar'
						<svg.spectrum-PickerButton-icon.isn-PickerButton-mark
							viewBox='0 0 18 18'
							width='18'
							height='18'
							fill='none'
							stroke='currentColor'
							stroke-width='1.4'
							stroke-linecap='round'
							focusable='false'
							aria-hidden='true'
						>
							<rect x='2.5' y='3.5' width='13' height='12' rx='1.5'>
							<path d='M2.5 7h13M6 2.5v2M12 2.5v2'>
					else
						<Icon.spectrum-PickerButton-icon name=store.icon size=store.size>

connectStore(PickerButton, PickerButtonStore)
