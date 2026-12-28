# All of the TextField's styles: Spectrum's textfield CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './text-field.styles'
import '../../lib/validation.styles'
import { TextFieldStore } from './text-field.store'
import { connectStore } from '../../lib/store-tag'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'
import { Icon } from '../icon/icon'
import { ClearButton } from '../clear-button/clear-button'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './text-field.store'

# Spectrum text field: one line of writing, with its name above or beside it and its help
# underneath. Its own data lives in a TextFieldStore (text-field.store.imba).
#
#   <TextField label='Email' type='email' required @input=(do form.email = $1.detail.value)>
#   <TextField label='Nickname' maxLength=20 showCount helpText='Up to 20 letters'>
#   <TextField store=search quiet sideLabel fullWidth>
#
# For multiple lines of prose, use the TextArea (text-area/): the two differ in what they hold,
# not only in how they look.
#
# The field says what kind of writing it takes — an email address, a date, a number — which is
# what decides the keyboard a phone offers and what a browser will fill in. While it is marked
# invalid it draws Spectrum's alert; marked valid it draws its own checkmark, which is simba's
# addition (validation.styles.imba).
# Each field needs an id of its own so its name can point at it. Without one `FieldLabel` draws
# plain text rather than a `<label for=…>` — it refuses to label nothing — and then the only
# accessible name the field has is whatever its placeholder happens to say.
let nextFieldId = 0

export tag TextField
	#inputId = "simba-field-{++nextFieldId}"

	get input
		$input

	def focus
		$input and $input.focus!

	def select
		$input and $input.select!

	def handleInput e
		return if store.inert
		store.setValue(e.target.value)
		emit('input', { value: store.value })

	def handleChange e
		# the input's own `change` bubbles too, and a page listening for one event would get
		# two — one of them without the detail it expects
		e.stopPropagation!
		return if store.inert
		emit('change', { value: store.value })

	# Emptying the field is both an input and a change — the writing is gone and the field has
	# settled on nothing — so a page listening for either hears about it. A field built on this
	# one hears it the same way, which is how the colour and spacing fields learn their value
	# went without wiring anything of their own.
	def handleClear e
		e.stopPropagation!
		return if store.inert
		store.clear!
		$input.focus! if $input
		emit('input', { value: '' })
		emit('change', { value: '' })

	def rendered
		return unless $input
		# A limit of 0 means none at all, and `maxlength="0"` would mean a field that takes
		# nothing, so the attribute is put there and taken away rather than set to a number.
		if store.hasLimit
			$input.setAttribute('maxlength', String(store.maxLength))
		else
			$input.removeAttribute('maxlength')
		# `pattern` is the one attribute here that an empty string does not turn off: the browser
		# anchors what it is given, so `pattern=""` matches the empty value and nothing else, and
		# a field with writing in it reports itself invalid. It is put there and taken away rather
		# than emptied.
		if store.pattern
			$input.setAttribute('pattern', store.pattern)
		else
			$input.removeAttribute('pattern')
		# the field follows the store except while it is being typed into, where writing the
		# value back would move the cursor to the end on every keystroke
		$input.value = store.value unless document.activeElement == $input

	# The page's id when it gave one, this instance's otherwise.
	get inputId
		self.id ? "{self.id}-input" : #inputId

	def render
		<self.spectrum-TextField.spectrum-Validated
			.is-full-width=store.fullWidth
			.spectrum-TextField--sideLabel=store.sideLabel
		>
			if store.label or store.countsDown
				<div.spectrum-TextField-labelRow>
					if store.label
						<FieldLabel.spectrum-TextField-label
							label=store.label
							size=store.size
							side=(store.sideLabel ? 'left' : 'none')
							required=store.required
							disabled=store.disabled
							forId=inputId
						>
							# a ContextualHelp the page gives the field goes beside its name
							<slot name='contextualHelp' slot='contextualHelp'>
					if store.countsDown
						# Spectrum draws what is left of the limit at the end of the label row.
						# It is not read out: the field already carries `maxlength`, which a
						# screen reader announces, and a number that changes on every keystroke
						# would talk over the writing.
						<div.spectrum-Textfield-characterCount.spectrum-TextField-count
							.is-over=store.isOverLimit
							aria-hidden='true'
						> store.countLabel
			<div.spectrum-Textfield.spectrum-TextField-field.{store.sizeClass}
				.spectrum-Textfield--quiet=store.quiet
				.is-disabled=store.disabled
				.is-invalid=store.isInvalid
				.is-valid=store.isValid
				.has-clear=store.showsClear
			>
				# Spectrum's own field marks: its workflow alert when the writing is wrong, its
				# Checkmark UI icon when it is good.
				if store.isInvalid
					<Icon.spectrum-Textfield-validationIcon.spectrum-TextField-validationIcon
						name='AlertTriangle'
						size='S'
						decorative=yes
					>
				elif store.isValid
					<svg.spectrum-Textfield-validationIcon.spectrum-TextField-validationIcon.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
						viewBox=uiIconBox('Checkmark100')
						focusable='false'
						aria-hidden='true'
					>
						for part in uiIcon('Checkmark100')
							<path d=part.d transform=part.transform
								.spectrum-UIIcon--medium=(part.scale == 'medium')
								.spectrum-UIIcon--large=(part.scale == 'large')
							>
				<input$input.spectrum-Textfield-input.spectrum-TextField-input
					id=inputId
					type=store.type
					value=store.value
					name=(store.name or '')
					placeholder=(store.placeholder or '')
					autocomplete=(store.autoComplete or '')
					required=store.required
					disabled=store.disabled
					readOnly=store.readOnly
					ariaLabel=(store.label ? null : (store.ariaLabel or 'Text field'))
					ariaInvalid=store.ariaInvalid
					@input=handleInput
					@change=handleChange
				>
				# One row at the end of the field, holding the cross and whatever a component built
				# on this one puts there — the ColorField's swatch, say. The row is what is
				# positioned; what is in it just sits side by side, so a component slots a
				# control in rather than placing one.
				<div.spectrum-TextField-end>
					if store.showsClear
						<ClearButton$clear.spectrum-TextField-clear
							size=store.clearSize
							label=store.clearName
							@click=handleClear
						>
					<slot name='end'>
			if store.shownHelp
				<HelpText.spectrum-TextField-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>

connectStore(TextField, TextFieldStore, ['value'])
