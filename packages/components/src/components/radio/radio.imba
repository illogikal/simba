# All of the Radio's styles: Spectrum's radio CSS, copied into Imba by `bun run styles`, and
# the tag's own rules in the file's "Local styles" section. The group around them is a
# <FieldGroup>, which brings its own.
import './radio.styles'
import '../../lib/validation.styles'
import { RadioStore, RadioGroupStore } from './radio.store'
import { connectStore } from '../../lib/store-tag'
import { FieldGroup } from '../field-group/field-group'

export * from './radio.store'

# One button of a set. Its own data lives in a RadioStore (radio.store.imba), but a page
# usually writes only its label and its value and lets the <RadioGroup> around it decide the
# rest:
#
#   <Radio label='By email' value='email'>
#
# The whole thing is a `<label>` with a real `<input type='radio'>` inside it, so the words are
# part of the control: pressing them picks the button, and the browser's own focus, keyboard
# and form behaviour comes with it rather than being rebuilt here. One set shares one `name`,
# which is what makes the arrow keys walk between them and only one of them stay picked.
#
# Read-only is ours, not the platform's: an input has no readonly state for radios, so the
# change is undone and `aria-readonly` says why.
export tag Radio
	get input
		$input

	def handleChange e
		# the input's own `change` bubbles too, and a page listening for one event would get
		# two — one of them without the detail it expects
		e.stopPropagation!
		if store.readOnly
			# the browser has already picked it: put it back
			e.preventDefault!
			$input.checked = store.checked
			return
		store.setChecked(yes)
		emit('change', { checked: yes, value: store.value })

	# `checked` is set on the element rather than written into the markup: the browser owns it
	# once the reader has pressed anything, and the attribute would only say what it started as.
	def rendered
		$input.checked = store.checked

	<self.spectrum-Radio-host
		.is-valid=store.isValid
	>
		<label.spectrum-Radio.{store.sizeClass}
			.spectrum-Radio--emphasized=store.emphasized
			.is-invalid=store.isInvalid
			.is-readOnly=store.readOnly
			.is-disabled=store.disabled
		>
			<input$input.spectrum-Radio-input
				type='radio'
				name=(store.name or null)
				value=store.value
				disabled=store.disabled
				# No `aria-readonly` here: a radio does not take one — axe fails it as
				# aria-allowed-attr — and the group above is what carries it (see RadioGroup).
				ariaInvalid=store.ariaInvalid
				@change=handleChange
			>
			<span.spectrum-Radio-button>
			<span.spectrum-Radio-label>
				<slot> store.label

connectStore(Radio, RadioStore)

# A set of radio buttons, and the only useful way to have any: one button is a choice of one.
# The group holds the value, hands every button the same size and treatment, and gives them all
# one name so the browser treats them as a set.
#
#   <RadioGroup label='Notify me' value='email' @change=(do save($1.detail.value))>
#     <Radio label='By email' value='email'>
#     <Radio label='By text' value='text'>
#
#   <RadioGroup label='Size' horizontal validation='invalid' errorText='Pick a size'>…
#   <RadioGroup store=delivery sideLabel>…
#
# The label over the set, the layout and the words underneath are a <FieldGroup>'s, which this
# renders around the buttons. What is its own is the value: the group reads the children on
# every render, ticks the one whose value matches and unticks the rest, so a page never has to
# keep a `checked` flag per button.
export tag RadioGroup
	# one name per group, so two sets on a page do not become one. A page that is posting a
	# form gives its own; this is for every other page, which should not have to think about it.
	get groupName
		return store.name if store.name
		#name ||= "isn-radio-{Math.random!.toString(36).slice(2, 9)}"

	get buttons
		return [] unless self.querySelectorAll
		Array.from(self.querySelectorAll('.spectrum-Radio-host'))

	def handleChange e
		# a button's own event, on its way out of the group: the group's value follows it and
		# the group sends one of its own in its place, so a page hears one event per press
		# (COMPONENT_NOTES.md, batch 11)
		return if e.target == self
		e.stopPropagation!
		const value = e.detail and e.detail.value
		return unless value != undefined
		store.select(value)
		sync!
		emit('change', { value: store.value })

	# Every button is handed what the group says, and the one whose value matches is the one
	# that is picked. Done on each render rather than only on a press, so a value set by the
	# page — or a button added later — lands the same way.
	def sync
		for button in buttons
			button.name = groupName
			button.size = store.size
			button.emphasized = store.emphasized
			button.readOnly = store.readOnly
			button.disabled = store.disabled or button.disabled
			button.validation = store.validation
			button.checked = button.value == store.value and store.value != ''

	def mount
		sync!

	def rendered
		sync!

	def render
		<self.spectrum-RadioGroup @change=handleChange>
			<FieldGroup
				label=store.label
				size=store.size
				horizontal=store.horizontal
				sideLabel=store.sideLabel
				helpText=store.helpText
				errorText=store.errorText
				validation=store.validation
				required=store.required
				disabled=store.disabled
				role='radiogroup'
				# the whole set is what is read-only, and a radiogroup is a role that takes it;
				# one radio button cannot say it for itself
				aria-readonly=(store.readOnly ? 'true' : 'false')
			>
				<slot>

connectStore(RadioGroup, RadioGroupStore)
