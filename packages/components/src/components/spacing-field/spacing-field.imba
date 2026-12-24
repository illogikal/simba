# All of the SpacingField's styles: its own rules, plus the text field's, which it is built on.
import './spacing-field.styles'
# the token rows are real buttons, so they press like every other button of ours
import '../../lib/press.styles'
import '../text-field/text-field.styles'
import { SpacingFieldStore, bracketsBalance } from './spacing-field.store'
import { connectStore } from '../../lib/store-tag'
import { TextField } from '../text-field/text-field'
import { ClearButton } from '../clear-button/clear-button'
import { Popover, createPopoverStore } from '../popover/popover'
import { declared, names, referenceChain, resolve, variableNameIn } from '../../lib/css-vars'

export * from './spacing-field.store'

# A length that can hold a variable, built the way the ColorField is: a TextField with a control
# at the end of it that opens a list.
#
#   <SpacingField label='Gap' value='var(--spectrum-spacing-200)'>
#   <SpacingField label='Inset' value='12px' variables>
#   <SpacingField label='Padding' scale='--brand-tight,--brand-roomy'>
#
# All of its data lives in a SpacingFieldStore (spacing-field.store.imba).
#
# **What is typed is what is kept.** A stepper would be the obvious control for a length and it
# is the wrong one: it can only hold a number, and most of the lengths in a themed page are not
# numbers but names — `var(--spectrum-spacing-200)`. A field that flattened that to `12px` would
# quietly cut the value off from the theme it came from, and the next time the theme moved the
# number would stay where it was. So this is a text field first, and `value` comes back out
# exactly as it went in.
#
# **The list at the end is Spectrum's spacing scale**, and, with `variables`, whatever the page
# itself declares that comes out as a length. Each row shows the name and what it resolves to
# here, because `--spectrum-spacing-400` tells a reader nothing on its own.
export tag SpacingField
	# What was last worked out about the variable in the field, so the work is not redone on
	# every render for a value that has not moved.
	#lastLookedUp = null
	# the last variable list worked out, and what was typed when it was
	#varCache = null

	# The variables on offer, narrowed by whatever is in the field. Capped: a themed page declares
	# thousands and nobody reads past the first screenful — what is typed is how the rest are
	# reached.
	get variableMatches
		# The popover's card stays in the page when it is shut, so without this every spacing
		# field on a page builds and keeps rows nobody is looking at.
		return [] unless store.variables and store.open
		const typed = store.value.trim!
		const looking = typed.startsWith('--') or typed.startsWith('var(')
		# Nothing resolves against an element the page has not taken in yet, and an empty answer
		# from that moment must not be remembered: it would be the answer for ever.
		return [] unless self.isConnected
		const key = looking ? typed : ''
		return #varCache.list if #varCache and #varCache.key == key
		# Only the ones that are lengths here. A theme declares plenty that are not — a color, a
		# duration, a font stack — and offering those in a spacing field is offering something
		# that cannot work.
		const found = []
		for name in names(document, key)
			break if found.length >= 60
			found.push(name) if isLength(resolve(self, name))
		#varCache = { key: key, list: found }
		found

	# Whether a resolved value is a length this field could hold. `0` counts, and so does `auto`:
	# both are answers a page gives to "how much space". A color or a font stack does not.
	def isLength value
		const text = String(value or '').trim!
		return no unless text
		return yes if text == 'auto' or text == '0'
		!!text.match(/^-?\d*\.?\d+(px|rem|em|%|vh|vw|vmin|vmax|ch|ex|pt|cm|mm|in)$/)

	# The browser's own answer, which is the only complete one: CSS grows units and functions, and
	# a list written here is a list that goes out of date. It is asked only to *widen* what the
	# store allows — a value the store rejected and the browser accepts is kept — never to reject
	# something the store was happy with, so what the tests see and what the page sees agree.
	def browserTakes value
		# Not `const css`: `css` is a keyword here, and a variable with that name is a parse
		# error reported as `Unexpected CSS`, which points at the wrong half of the line.
		const api = globalThis['CSS']
		return no unless api and api.supports
		try
			api.supports('margin', value) or api.supports('inline-size', value)
		catch
			no

	# What the field tells the TextField it is. A page that set `validation` itself keeps it; a
	# page that left it alone gets the verdict on what is actually in the field.
	get validationNow
		return store.validation if store.validation == 'invalid'
		return store.validation unless store.isInvalid
		# The browser is asked about the vocabulary, never about the structure. **CSS's tokenizer
		# closes an unclosed bracket at the end of the input**, so `CSS.supports('margin',
		# 'var(--x')` is true — it reads the value as `var(--x)`. A stylesheet does the same, which
		# is how a missing bracket swallows whatever follows it and is exactly the typo this field
		# exists to catch. So a value whose brackets do not balance is invalid, and no answer from
		# the browser changes that.
		return 'invalid' unless bracketsBalance(store.value)
		browserTakes(store.value.trim!) ? store.validation : 'invalid'

	# Where each one comes out, for the figure beside its name.
	def valueOfVariable name
		resolve(self, name)

	# A variable is only worth anything once the page can be asked what it means, which is why
	# this happens here rather than in the store: resolving needs an element and a stylesheet,
	# and a store has neither. The guard is not politeness — without it every render writes to
	# the store and asks for another render.
	def lookUpVariable
		const name = variableNameIn(store.value) or ''
		return if #lastLookedUp == name and name == ''
		const resolved = name ? resolve(self, name) : ''
		const chain = name ? referenceChain(name, declared(document)).join('|') : ''
		return if #lastLookedUp == name and store.resolved == resolved and store.chain == chain
		#lastLookedUp = name
		return if store.resolved == resolved and store.chain == chain
		store.set('resolved', resolved)
		store.set('chain', chain)
		# committing from inside a render does nothing, so it waits for the render to be over
		imba.commit!

	def rendered
		lookUpVariable!

	def handleInput e
		e.stopPropagation!
		store.setValue(e.target.value)
		emit('input', { value: store.value })

	def handleChange e
		e.stopPropagation!
		store.setValue(e.target.value)
		emit('change', { value: store.value, resolved: store.resolved })

	def handleClear e
		e.stopPropagation!
		store.clear!
		emit('change', { value: '', resolved: '' })

	def togglePicker e
		e.stopPropagation!
		store.set('open', !store.open)
		emit('open', { open: store.open })

	def handlePopover e
		store.set('open', !!e.detail) if store.open != !!e.detail

	def handleDismiss
		store.set('open', no)

	def handleKeydown e
		return unless e.key == 'Escape' and store.open
		e.stopPropagation!
		store.set('open', no)
		# Back to whatever opened the list, which is the field itself now that the picker button
		# is gone. `$picker` went with the button, and a ref that is not rendered is undefined —
		# so this quietly left focus on the page body, which drops a reader at the top of it.
		const input = self.querySelector('input')
		input.focus! if input

	# Picking a row writes the name as a `var(…)`, which is the form a page can use as it stands.
	def pick name
		store.setValue("var({name})")
		store.set('open', no)
		emit('change', { value: store.value, resolved: resolve(self, name) })

	# Made once and kept. A getter that calls `createPopoverStore` hands back a new store on every
	# read, so whatever the popover works out for itself is thrown away each render. `#popover`
	# rather than `popover`, because a tag's `popover` is the DOM's own property of that name.
	#popover = createPopoverStore({ alignment: 'start', matchWidth: yes, card: no })

	get popoverStore
		#popover.update({ open: store.open })
		#popover

	def render
		<self.spectrum-SpacingField-host
			.is-full-width=store.fullWidth
			.is-open=store.open
			@keydown=handleKeydown
		>
			<div$wrapper.spectrum-SpacingField.{store.sizeClass} .has-clear=store.showsClear>
				<TextField$field.spectrum-SpacingField-field
					value=store.value
					label=store.label
					placeholder=store.placeholder
					size=store.size
					quiet=store.quiet
					ariaLabel=(store.label ? "{store.label}, choose a spacing token" : 'Choose a spacing token')
					ariaExpanded=(store.open ? 'true' : 'false')
					ariaHasPopup='dialog'
					sideLabel=store.sideLabel
					fullWidth=store.fullWidth
					disabled=store.disabled
					readOnly=store.readOnly
					required=store.required
					name=store.name
					validation=validationNow
					helpText=store.helpText
					errorText=store.errorText
					autoComplete='off'
					@input=handleInput
					@change=handleChange
					@click.if(store.pickable)=togglePicker
				>
					# One row at the end of the field holding everything that lives inside it. The
					# slot takes elements, not conditions: a lone `if` around a slotted child
					# renders nothing at all, because what carries `slot` has to be the element.
					<div.spectrum-SpacingField-end slot='end'>
						if store.showsClear
							<ClearButton$clear.spectrum-SpacingField-clear
								label='Clear the length'
								size=store.endSize
								@click.stop=handleClear
							>
				# What the variable in the field comes out as, under the field where a help text
				# sits. A name says nothing about its length; the chain says where the name went.
				if store.isVariable and store.resolved
					<div.spectrum-SpacingField-resolved>
						<span.spectrum-SpacingField-resolvedValue> store.resolved
						if store.showsChain
							<span.spectrum-SpacingField-chain> store.chainNames.join(' → ')
			if store.pickable
				<Popover$popup
					anchor=$field
					store=popoverStore
					@open=handlePopover
					@dismiss=handleDismiss
				>
					# The card is put at the end of the page rather than inside this tag, so a key
					# pressed in it never reaches the host's own handler. Escape is listened for
					# here as well, or the list could only be closed with the mouse.
					<div.spectrum-Popover.is-open.spectrum-SpacingField-card
						role='dialog'
						ariaLabel=(store.label or 'Spacing')
						@keydown=handleKeydown
					>
						<div.spectrum-SpacingField-scale role='listbox' ariaLabel='Spacing scale'>
							for name in store.scaleNames
								<button.spectrum-SpacingField-token.spectrum-Pressable
									type='button'
									role='option'
									ariaSelected=(name == store.variableName)
									.is-picked=(name == store.variableName)
									@click.stop=pick(name)
								>
									# The length itself, drawn: a bar as wide as the value it stands
									# for says more than the number does, and a column of them reads
									# as the scale it is.
									<span.spectrum-SpacingField-tokenBar
										aria-hidden='true'
										[inline-size: valueOfVariable(name) or '0']
									>
									<span.spectrum-SpacingField-tokenName> name
									<span.spectrum-SpacingField-tokenValue> valueOfVariable(name)
						if store.variables
							# The page's own variables, which is where a themed page's spacing
							# actually lives. Each is shown with what it comes out as here.
							<div.spectrum-SpacingField-vars role='listbox' ariaLabel='CSS variables'>
								for name in variableMatches
									<button.spectrum-SpacingField-var.spectrum-Pressable
										type='button'
										role='option'
										ariaSelected=(name == store.variableName)
										.is-picked=(name == store.variableName)
										@click.stop=pick(name)
									>
										<span.spectrum-SpacingField-varName> name
										<span.spectrum-SpacingField-varValue> valueOfVariable(name)

connectStore(SpacingField, SpacingFieldStore)
