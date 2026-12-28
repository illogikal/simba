# The TextArea is drawn with Spectrum's textfield CSS — its own package covers both, and the
# multiline rules are in there — plus this tag's own rules in text-area.styles.imba.
import '../text-field/text-field.styles'
import './text-area.styles'
import '../../lib/validation.styles'
import { TextAreaStore } from './text-area.store'
import { connectStore } from '../../lib/store-tag'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'
import { Icon } from '../icon/icon'
import { ClearButton } from '../clear-button/clear-button'
import { strings } from '../../lib/strings'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './text-area.store'

# Spectrum text area: multiple lines of writing, with its name above or beside it and its help
# underneath. Its own data lives in a TextAreaStore (text-area.store.imba).
#
#   <TextArea label='Notes' rows=6 @input=(do draft.notes = $1.detail.value)>
#   <TextArea label='Message' maxLength=280 showCount grows>
#   <TextArea store=comment quiet fullWidth resize='none'>
#
# For one line of a known kind — an email address, a date, a number — use the TextField.
#
# An area can be dragged bigger, or it can grow with the writing, which is the same control
# measuring itself after every keystroke. A growing area is never dragged: it is already the
# size of what is in it.
# Each field needs an id of its own so its name can point at it. Without one `FieldLabel` draws
# plain text rather than a `<label for=…>` — it refuses to label nothing — and then the only
# accessible name the field has is whatever its placeholder happens to say.
let nextFieldId = 0

export tag TextArea
	#inputId = "simba-area-{++nextFieldId}"

	get input
		$input

	def focus
		$input and $input.focus!

	def select
		$input and $input.select!

	# An area that grows is sized by its own content: the height is cleared and then set to
	# what the writing needs, which is the one way to shrink it again when a line is deleted.
	def fit
		return unless store.grows and $input
		$input.style.height = 'auto'
		$input.style.height = "{$input.scrollHeight}px"

	def handleInput e
		return if store.inert
		store.setValue(e.target.value)
		fit!
		emit('input', { value: store.value })

	def handleChange e
		e.stopPropagation!
		return if store.inert
		emit('change', { value: store.value })

	# Emptying the area leaves the reader where they were working, so focus goes back to the
	# writing rather than staying on a button that has just taken itself away.
	def handleClear e
		e.stopPropagation!
		return if store.inert
		store.clear!
		fit!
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
		# the area follows the store except while it is being written in, where writing the
		# value back would move the cursor to the end on every keystroke
		unless document.activeElement == $input
			$input.value = store.value
			fit!

	# The page's id when it gave one, this instance's otherwise.
	get inputId
		self.id ? "{self.id}-input" : #inputId

	def render
		<self.spectrum-TextArea.spectrum-Validated
			.is-full-width=store.fullWidth
			.spectrum-TextArea--sideLabel=store.sideLabel
		>
			if store.label or store.countsDown
				<div.spectrum-TextArea-labelRow>
					if store.label
						<FieldLabel.spectrum-TextArea-label
							label=store.label
							size=store.size
							side=(store.sideLabel ? 'left' : 'none')
							required=store.required
							disabled=store.disabled
							forId=inputId
						>
							# a ContextualHelp the page gives the area goes beside its name
							<slot name='contextualHelp' slot='contextualHelp'>
					if store.countsDown
						# what is left of the limit, not read out: the area carries `maxlength`,
						# which a screen reader announces, and a number that changes on every
						# keystroke would talk over the writing
						<div.spectrum-Textfield-characterCount.spectrum-TextArea-count
							.is-over=store.isOverLimit
							aria-hidden='true'
						> store.countLabel
			<div.spectrum-Textfield.spectrum-Textfield--multiline.spectrum-TextArea-field.{store.sizeClass}
				.has-clear=store.showsClear
				.spectrum-Textfield--quiet=store.quiet
				.spectrum-Textfield--grows=store.grows
				.is-disabled=store.disabled
				.is-invalid=store.isInvalid
				.is-valid=store.isValid
			>
				if store.isInvalid
					<Icon.spectrum-Textfield-validationIcon.spectrum-TextArea-validationIcon
						name='AlertTriangle'
						size='S'
						decorative=yes
					>
				elif store.isValid
					<svg.spectrum-Textfield-validationIcon.spectrum-TextArea-validationIcon.spectrum-UIIcon.spectrum-UIIcon-Checkmark100
						viewBox=uiIconBox('Checkmark100')
						focusable='false'
						aria-hidden='true'
					>
						for part in uiIcon('Checkmark100')
							<path d=part.d transform=part.transform
								.spectrum-UIIcon--medium=(part.scale == 'medium')
								.spectrum-UIIcon--large=(part.scale == 'large')
							>
				<textarea$input.spectrum-Textfield-input.spectrum-TextArea-input
					id=inputId
					name=(store.name or '')
					rows=store.rowsAttribute
					placeholder=(store.placeholder or '')
					required=store.required
					disabled=store.disabled
					readOnly=store.readOnly
					style=store.resizeStyle
					ariaLabel=(store.label ? null : 'Text area')
					ariaInvalid=store.ariaInvalid
					@input=handleInput
					@change=handleChange
				>
				# In the top corner, beside the first line of writing: the bottom corner is the
				# resize grabber's, and the counter's. It steps inward by the room a validation
				# mark takes, so the two never land on the same spot.
				if store.showsClear
					<ClearButton$clear.spectrum-TextArea-clear
						size=store.clearSize
						label=strings.clearWriting
						@click=handleClear
					>
			if store.shownHelp
				<HelpText.spectrum-TextArea-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>

connectStore(TextArea, TextAreaStore, ['value'])
