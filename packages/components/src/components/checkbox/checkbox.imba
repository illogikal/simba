# All of the Checkbox's styles: Spectrum's checkbox CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './checkbox.styles'
import '../../lib/validation.styles'
import { CheckboxStore } from './checkbox.store'
import { connectStore } from '../../lib/store-tag'
import { HelpText } from '../help-text/help-text'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './checkbox.store'

# Spectrum checkbox: a box that is on, off, or neither. Its own data lives in a CheckboxStore
# (checkbox.store.imba).
#
#   <Checkbox label='Remember me'>
#   <Checkbox label='Select all' indeterminate>
#   <Checkbox label='Agree' emphasized size='L' @change=(do console.log($1.detail.checked))>
#   <Checkbox store=myStore>
#
# The whole thing is a `<label>` with a real `<input type='checkbox'>` inside it, so the words
# are part of the control: clicking them ticks the box, and the browser's own focus, keyboard
# and form behaviour comes with it rather than being rebuilt here. The box and the tick are
# drawn beside the input, which Spectrum's CSS hides.
#
# Read-only is ours, not the platform's: an input has no readonly state for checkboxes, so the
# change is undone and `aria-readonly` says why.
export tag Checkbox
	get input
		$input

	def handleChange e
		# the input's own `change` bubbles too, and a page listening for one event would get
		# two — one of them without the detail it expects
		e.stopPropagation!
		if store.readOnly
			# the browser has already flipped it: put it back
			e.preventDefault!
			$input.checked = store.checked
			$input.indeterminate = store.indeterminate
			return
		store.toggle!
		emit('change', { checked: store.checked, value: store.value })

	# `indeterminate` is a property only: there is no attribute for it, so it is set on the
	# element after every render rather than written into the markup.
	def rendered
		$input.indeterminate = store.indeterminate
		$input.checked = store.checked

	<self.spectrum-Checkbox-host
		.is-valid=store.isValid
		.is-full-width=store.fullWidth
	>
		<label.spectrum-Checkbox.{store.sizeClass}
			.spectrum-Checkbox--emphasized=store.emphasized
			.is-indeterminate=store.indeterminate
			.is-invalid=store.isInvalid
			.is-readOnly=store.readOnly
			.is-disabled=store.disabled
		>
			<input$input.spectrum-Checkbox-input
				type='checkbox'
				name=(store.name or null)
				value=store.value
				disabled=store.disabled
				# 'false', not null: a dashed attribute set to null is written out as the word
				# "null", which is not a value aria-readonly has
				aria-readonly=(store.readOnly ? 'true' : 'false')
				ariaLabel=store.accessibleLabel
				ariaInvalid=store.ariaInvalid
				@change=handleChange
			>
			<span.spectrum-Checkbox-box>
				# Spectrum colours the tick and the dash; the drawings are its own UI icons.
				<svg.spectrum-Checkbox-checkmark.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
					viewBox=uiIconBox('Checkmark100')
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon('Checkmark100')
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
				<svg.spectrum-Checkbox-partialCheckmark.spectrum-UIIcon.spectrum-UIIcon-Dash100
					viewBox=uiIconBox('Dash100')
					focusable='false'
					aria-hidden='true'
				>
					for part in uiIcon('Dash100')
						<path d=part.d transform=part.transform
							.spectrum-UIIcon--medium=(part.scale == 'medium')
							.spectrum-UIIcon--large=(part.scale == 'large')
						>
			if store.showLabel
				<span.spectrum-Checkbox-label> store.label
		if store.shownHelp
			<HelpText.spectrum-Checkbox-help
				label=store.shownHelp
				size=store.size
				variant=(store.isInvalid ? 'negative' : 'neutral')
				# nothing inside these draws the alert, so the words carry it
				icon=store.isInvalid
				disabled=store.disabled
			>

connectStore(Checkbox, CheckboxStore)
