# All of the Stepper's styles: Spectrum's stepper CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './stepper.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import { StepperStore } from './stepper.store'
import { connectStore } from '../../lib/store-tag'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'
import { uiIcon } from '../../lib/ui-icons.generated'

export * from './stepper.store'

# Spectrum stepper: a number with two little buttons that walk it. Its own data lives in a
# StepperStore (stepper.store.imba).
#
#   <Stepper label='Copies' value=1 min=1 max=99 @change=(do order.copies = $1.detail.value)>
#   <Stepper store=zoom step=0.25 min=0.5 max=4>
#   <Stepper label='Seats' value=4 quiet autoWidth>
#
# The value is kept on a step and inside its bounds wherever it comes from — a press, an arrow
# key, a typed number, or the page setting it — so a field with `step=5` never shows 23. The
# arithmetic rounds off float noise too: `0.1 + 0.2` reads as `0.3` here.
#
# It is a `spinbutton`, which is what the arrow keys, Home, End, Page Up and Page Down work
# against, and what a screen reader reads as "4, between 1 and 99".
export tag Stepper
	def focus
		$input and $input.focus!

	def report
		emit('change', { value: store.steppedValue })

	# Not `step`: connectStore gives the tag a prop for every store field, so a method of that
	# name would be written over by the store's own `step` (COMPONENT_NOTES.md, batch 13).
	def nudge by
		return if store.inert
		# the move came from a button or a key, not from typing, so the field follows it
		#typing = no
		const was = store.steppedValue
		by > 0 ? store.increment! : store.decrement!
		report! if store.steppedValue != was

	def handleInput e
		return if store.inert
		# While the reader is typing, the field holds what they typed — pulling "1" onto a step
		# as they reach for "12" would fight them. The store is set from it, and `rendered`
		# leaves the field alone until focus goes.
		const typed = Number($input.value)
		#typing = yes
		return if $input.value == '' or Number.isNaN(typed)
		store.setValue(typed)
		report!

	def handleBlur
		# now the field catches up with the store: whatever was typed lands on a step
		#typing = no
		$input.value = store.shownValue if $input

	def handleKeydown e
		return if store.inert
		#typing = no
		const big = (store.step > 0 ? store.step : 1) * 10
		if e.key == 'ArrowUp'
			e.preventDefault!
			nudge(1)
		elif e.key == 'ArrowDown'
			e.preventDefault!
			nudge(-1)
		elif e.key == 'PageUp'
			e.preventDefault!
			store.setValue(store.steppedValue + big)
			report!
		elif e.key == 'PageDown'
			e.preventDefault!
			store.setValue(store.steppedValue - big)
			report!
		elif e.key == 'Home'
			e.preventDefault!
			store.setValue(store.min)
			report!
		elif e.key == 'End'
			e.preventDefault!
			store.setValue(store.max)
			report!

	def rendered
		return unless $input
		# The field follows the store, except while it is being typed into: pulling "1" onto a
		# step as the reader reaches for "12" would fight them. A press or an arrow key is not
		# typing, so those land in the field even while it has the keyboard.
		return if #typing and document.activeElement == $input
		$input.value = store.shownValue

	def render
		<self.isn-Stepper>
			if store.label
				<FieldLabel.isn-Stepper-label label=store.label size=store.size disabled=store.disabled>
			<div.spectrum-Stepper.isn-Stepper-field.{store.sizeClass}
				.spectrum-Stepper--quiet=store.quiet
				.is-invalid=store.isInvalid
				.is-disabled=store.disabled
				style=store.autoWidthStyle
			>
				<input$input.spectrum-Stepper-input.isn-Stepper-input
					type='text'
					inputMode='decimal'
					role='spinbutton'
					name=(store.name or null)
					disabled=store.disabled
					readOnly=(store.readOnly or !store.typable)
					ariaValueNow=String(store.steppedValue)
					ariaValueMin=String(store.min)
					ariaValueMax=String(store.max)
					# the written label is not tied to the field by `for`, so the field carries
					# the name itself (axe: label)
					ariaLabel=(store.label or 'Stepper')
					ariaInvalid=store.ariaInvalid
					@input=handleInput
					@blur=handleBlur
					@keydown=handleKeydown
				>
				# Spectrum draws the two buttons as one block at the end of the field. They are
				# not in the tab order: the field has the keyboard and the arrow keys do what
				# they do, so a reader tabbing through a form does not meet three stops where
				# there is one control.
				<span.spectrum-Stepper-buttons.isn-Stepper-buttons>
					<button.spectrum-Stepper-button.spectrum-Stepper-button--stepUp.spectrum-Pressable
						type='button'
						tabIndex='-1'
						ariaHidden='true'
						disabled=(store.inert or store.atMax)
						@click=(nudge(1))
					>
						<svg.isn-Stepper-mark.spectrum-UIIcon.spectrum-UIIcon-ChevronUp75
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronUp75')
								<path d=part.d
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
					<button.spectrum-Stepper-button.spectrum-Stepper-button--stepDown.spectrum-Pressable
						type='button'
						tabIndex='-1'
						ariaHidden='true'
						disabled=(store.inert or store.atMin)
						@click=(nudge(-1))
					>
						<svg.isn-Stepper-mark.spectrum-UIIcon.spectrum-UIIcon-ChevronDown75
							focusable='false'
							aria-hidden='true'
						>
							for part in uiIcon('ChevronDown75')
								<path d=part.d
									.spectrum-UIIcon--medium=(part.scale == 'medium')
									.spectrum-UIIcon--large=(part.scale == 'large')
								>
			if store.shownHelp
				<HelpText.isn-Stepper-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>

connectStore(Stepper, StepperStore)
