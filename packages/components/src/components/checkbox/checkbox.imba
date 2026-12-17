# All of the Checkbox's styles: Spectrum's checkbox CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './checkbox.styles'
import '../../lib/validation.styles'
import { CheckboxStore } from './checkbox.store'
import { connectStore } from '../../lib/store-tag'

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

	<self.isn-Checkbox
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
				ariaInvalid=store.ariaInvalid
				@change=handleChange
			>
			<span.spectrum-Checkbox-box>
				# Spectrum colours the tick and the dash but draws neither: both are ours.
				<svg.spectrum-Checkbox-checkmark
					viewBox='0 0 12 12'
					fill='none'
					stroke='currentColor'
					stroke-width='2'
					stroke-linecap='round'
					stroke-linejoin='round'
					focusable='false'
					aria-hidden='true'
				>
					<path d='M2 6.5L4.75 9.25 10 3.5'>
				<svg.spectrum-Checkbox-partialCheckmark
					viewBox='0 0 12 12'
					fill='none'
					stroke='currentColor'
					stroke-width='2'
					stroke-linecap='round'
					focusable='false'
					aria-hidden='true'
				>
					<path d='M2.5 6h7'>
			if store.label
				<span.spectrum-Checkbox-label> store.label

connectStore(Checkbox, CheckboxStore)
