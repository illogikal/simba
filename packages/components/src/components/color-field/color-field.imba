# All of the ColorField's styles: its own rules, plus the text field's, which it is built on.
import './color-field.styles'
# the variable rows are real buttons, so they press like every other button of ours
import '../../lib/press.styles'
import '../text-field/text-field.styles'
import { ColorFieldStore } from './color-field.store'
import { connectStore } from '../../lib/store-tag'
import { TextField } from '../text-field/text-field'
import { Swatch } from '../swatch/swatch'
import { ColorSlider } from '../color-slider/color-slider'
import { ColorEditor } from '../color-editor/color-editor'
import { Popover } from '../popover/popover'
import { parseColor } from '../../lib/color'
import { declared, names, referenceChain, resolve, variableNameIn } from '../../lib/css-vars'
import { strings } from '../../lib/strings'

export * from './color-field.store'

# Spectrum has no color field of its own: this is a TextField with a swatch at the end of it,
# which is how the old repo built one by hand on its color-area page.
#
#   <ColorField label='Brand' value='#663399'>
#   <ColorField label='Tint' alpha palette=['#663399', '#2680eb', '#e8833a']>
#   <ColorField label='Ink' colorSpace='oklch' format='oklch' spacePicker>
#   <ColorField label='Fill' variant='wheel' recent>
#
# All of its data lives in a ColorFieldStore (color-field.store.imba).
#
# **It is a text field first.** A color is a thing people paste — out of a brand document, out
# of a stylesheet, out of a message — so anything the browser can read is read: `#663399`,
# `rebeccapurple`, `rgb(102 51 153)`, `oklch(…)`. What comes back out of `value` is written one
# way, in the field's `format` and `colorSpace`, so a page gets one shape of answer. The
# rewriting waits until the reader has finished with the field: one that rewrites under the
# cursor cannot be typed in.
#
# **The swatch at the end is the picker.** It is a real Swatch, pressed like any other, and it
# opens a popover holding a ColorEditor: the colors the page offers, the recent ones, a color
# area with a hue slider or a ring (`variant`), an alpha slider, an eyedropper and the space
# picker. The text field and the picker are two ways at the same value, and either can be
# ignored. A page that wants the picker always open uses a ColorEditor on its own.
#
# `change` carries the color and what it is in every format (`lib/color.ts`'s `colorDetail`);
# `input` carries the same while a slider is still moving; `open` says the picker went up or
# came down.
export tag ColorField
	# The picker is told what to show from the field's own value every time it is drawn, so
	# there is one color here and not two that drift apart.
	# Whether the space picker's own menu is up. That menu is put at the end of the page, not
	# inside this popover, so a press on one of its options looks to the popover like a press
	# outside itself — and choosing a color space would shut the picker the reader is using.
	# While the menu is open the popover is told not to dismiss.
	#spaceMenuOpen = no
	# What was last worked out about the variable in the field, so the work is not redone on
	# every render for a value that has not moved.
	#lastLookedUp = null
	# the last variable list worked out, and what was typed when it was
	#varCache = null
	# The format the value was last written in, so a page that changes `format` afterwards gets
	# the value rewritten rather than left in the old notation until somebody edits it.
	#lastFormat = null

	# The variables on offer, narrowed by whatever is in the field. Capped, because a themed
	# page declares thousands and nobody reads past the first screenful — what is typed is how
	# the rest are reached.
	get variableMatches
		# The popover's card stays in the page when it is shut, so without this every color field
		# on a page builds and keeps sixty rows nobody is looking at — and a docs page now has
		# multiple of them.
		return [] unless store.variables and store.open
		const typed = store.value.trim!
		const looking = typed.startsWith('--') or typed.startsWith('var(')
		# Nothing can be resolved against an element the page has not taken in yet, and an empty
		# answer from that moment must not be remembered: it would be the answer for ever.
		return [] unless self.isConnected
		const key = looking ? typed : ''
		return #varCache.list if #varCache and #varCache.key == key
		# Only the ones that are actually colors here. A theme declares plenty that are not —
		# `--spectrum-blue-900-rgb` is three numbers for someone else to build a color out of —
		# and offering those in a color field is offering something that cannot work. Each is
		# asked what it comes out as, so the answer is what this element really sees.
		const found = []
		for name in names(document, key)
			break if found.length >= 60
			found.push(name) if parseColor(resolve(self, name), store.colorSpace)
		# worked out once per filter rather than once per render: this reads the computed style
		# of every variable the page declares, which is not something to do on a keystroke twice
		#varCache = { key: key, list: found }
		found

	# Where each one comes out, for the swatch beside its name.
	def colorOfVariable name
		resolve(self, name)

	# The color the picker should be sitting on: whatever the field holds, or Spectrum's blue
	# when it holds nothing yet, so the area opens somewhere rather than black.
	get pickedOrDefault
		store.picked or parseColor(store.placeholderColor, store.colorSpace) or { hue: 210, x: 1, y: 1, alpha: 1 }

	# A variable is only worth anything once the page can be asked what it means, which is why
	# this happens here rather than in the store: resolving needs an element and a stylesheet,
	# and a store has neither. The guard is not politeness — without it every render writes to
	# the store and asks for another render.
	def lookUpVariable
		return unless store.variables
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
		Promise.resolve!.then(do imba.commit!)

	# `format` is the page saying how it wants the color written, so the color it is already
	# holding is written that way too. `colorSpace` deliberately does not do this: the space is
	# how the picker works rather than how the value reads, and rewriting on it would move a
	# color the reader chose by eye to a different notation behind their back.
	def followFormat
		const format = store.format
		if #lastFormat == null
			#lastFormat = format
			return
		return if #lastFormat == format
		#lastFormat = format
		# a reference is not ours to rewrite, and nothing is written for text that is not a color
		return if store.isVariable or !store.isColor
		const rewritten = store.normalised
		return if !rewritten or rewritten == store.value
		store.set('value', rewritten)
		Promise.resolve!.then(do
			imba.commit!
			emit('change', store.detail)
		)

	def rendered
		lookUpVariable!
		followFormat!

	def openPicker
		return unless store.pickable
		return if store.open
		store.setOpen(yes)
		emit('open', yes)

	def closePicker
		return unless store.open
		store.setOpen(no)
		emit('open', no)

	# Pressed on the swatch (by the pointer or the keyboard): the picker opens and the focus goes
	# into it, as into any dialog, so the keyboard can reach the square and the sliders — the card
	# is put at the end of the page, and Tab from the swatch went on to the next field instead.
	# Opening it because a variable is being typed leaves the focus in the text, where it is wanted.
	def togglePicker
		if store.open
			closePicker!
		else
			openPicker!
			focusPicker!

	# The things in the picker the keyboard can stop on, in order.
	def pickerStops
		return [] unless $card
		const all = $card.querySelectorAll('input:not([disabled]), button:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
		Array.from(all).filter(do(el) el.getClientRects!.length > 0)

	# after the card has drawn and been placed: a frame for the render, one for the popover
	def focusPicker
		await new Promise(do(done) window.requestAnimationFrame(do window.requestAnimationFrame(done)))
		return unless store.open
		const first = pickerStops![0]
		first.focus! if first

	# Tab moves through the picker's stops here rather than by the browser's order: the card is
	# a popover in the top layer, and the browser's next stop after it was the field's own clear
	# button, which shut the picker by taking the focus out of it. Tab past the last stop, or
	# Shift-Tab before the first, puts the picker away and hands the focus back to the swatch, so
	# the next Tab goes on through the form from where it left.
	def handleCardTab e
		return unless e.key == 'Tab' and store.open
		const stops = pickerStops!
		return unless stops.length
		e.preventDefault!
		const active = document.activeElement
		# where the focus is: a stop, or inside one (a swatch group's roving swatch)
		let at = stops.findIndex(do(el) el == active or el.contains(active))
		if at < 0
			# not on a stop at all: count from the first stop after it
			at = stops.findIndex(do(el) active and active.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)
			at = (at < 0 ? stops.length : at) - (e.shiftKey ? 0 : 1)
		const next = at + (e.shiftKey ? -1 : 1)
		if next < 0 or next >= stops.length
			closePicker!
			$swatch.focus! if $swatch
		else
			stops[next].focus!

	# The popover went up or came down by any route — its own Escape and press-outside included
	# — so the store follows it, and a page that mirrors `open` hears about it here.
	def handlePopover e
		const open = !!e.detail
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	# Put away by the keyboard: hand the field back, but only when the keyboard was inside the
	# picker. A press elsewhere on the page has already put the focus where the reader wanted it.
	def handleDismiss
		$field.focus! if self.contains(document.activeElement)

	def handleKeydown e
		if e.key == 'Escape' and store.open
			e.preventDefault!
			e.stopPropagation!
			closePicker!
			# Focus is inside the card, which is about to go; without this it would fall back
			# to the body and the reader would lose their place in the form.
			$swatch.focus! if $swatch

	# Everything inside this tag — the text field, the area, the sliders, the palette — sends out
	# events of its own, and they are all called `input` or `change`. Left alone they would carry
	# on past this tag and reach the page as if they came from the field itself, which is how a
	# drag in the color area put `33.6` in the box: that was the area's own number, not a
	# color. So each one is stopped here, and what the page hears is this tag's own event with
	# this tag's own detail.
	def handleInput e
		e.stopPropagation!
		return if store.readOnly
		store.typed(e.target.value)
		# Someone who has started writing a variable name is looking for one: bring the list up
		# rather than making them find the swatch to see what they are typing against.
		const typed = String(e.target.value or '').trim!
		openPicker! if store.variables and (typed.startsWith('--') or typed.startsWith('var('))
		emit('input', store.detail)

	# They have finished with it, so it is written the one way, and the page hears the color.
	def handleChange e
		e.stopPropagation!
		return if store.readOnly
		store.typed(e.target.value)
		store.settle!
		emit('change', store.detail)

	# From the picker: the area, a slider, or one of the page's own colors.
	def takeColor color, ended = yes
		return unless store.pickable
		store.picks(color)
		emit((ended ? 'change' : 'input'), store.detail)

	def handleArea e
		e.stopPropagation!
		takeColor(e.detail and e.detail.color, e.type == 'change')

	# A variable chosen from the list. The field keeps the reference; the color follows from
	# it on the next render, the same as if it had been typed.
	def pickVariable name
		store.picksVariable(name)
		lookUpVariable!
		emit('change', store.detail)

	# From the ColorEditor in the popover: a color, and with it the space the reader may have
	# changed and the recent colors it remembers, which the field keeps so a page can read them.
	def handleEditor e
		e.stopPropagation!
		const detail = e.detail
		return unless detail and typeof detail == 'object'
		store.set('colorSpace', detail.colorSpace) if detail.colorSpace and detail.colorSpace != store.colorSpace
		store.set('recentColors', detail.recent.join('\n')) if Array.isArray(detail.recent)
		takeColor(detail.color, e.type == 'change') if detail.color

	# Back to an empty field. The focus goes to the writing rather than staying on a button
	# that has just disappeared, so the next thing typed lands where it is expected.
	def handleClear e
		e.stopPropagation!
		store.clear!
		emit('change', store.detail)
		$field.focus! if $field

	def handleSpaceOpen e
		e.stopPropagation!
		#spaceMenuOpen = !!e.detail

	def render
		const picked = pickedOrDefault
		<self.spectrum-ColorField-host
			.is-full-width=store.fullWidth
			.is-open=store.open
			@keydown=handleKeydown
		>
			<div$wrapper.spectrum-ColorField .has-clear=store.showsClear>
				<TextField$field.spectrum-ColorField-field
					value=store.value
					label=store.label
					placeholder=store.placeholder
					size=store.size
					quiet=store.quiet
					sideLabel=store.sideLabel
					fullWidth=store.fullWidth
					disabled=store.disabled
					readOnly=store.readOnly
					required=store.required
					name=store.name
					validation=(store.isInvalid ? 'invalid' : store.validation)
					helpText=store.helpText
					errorText=store.errorText
					autoComplete='off'
					clearable=store.clearable
					clearLabel=strings.clearColor
					@input=handleInput
					@change=handleChange
				>
					# One row at the end of the field holding everything that lives inside it. The
					# slot takes elements, not conditions: a lone `if` around a slotted child
					# renders nothing at all, because what carries `slot` has to be the element.
					<div.spectrum-ColorField-end slot='end'>
						# A swatch of what is in the field, which is also the way to the picker. A
						# bare Swatch rather than one of Spectrum's infield buttons, because what
						# it has to show is a color.
						<Swatch$swatch.spectrum-ColorField-swatch
							color=store.swatchColor
							nothing=(!store.isColor and !store.placeholderShown)
							# Not the field's own label: a reader moving through the field would
							# hear the same words twice and learn nothing about what this one does.
							label=(store.label ? strings.chooseColorFor.replace('{label}', store.label) : strings.chooseColor)
							ariaExpanded=store.open
							ariaHasPopup='dialog'
							size=store.swatchSize
							disabled=(!store.pickable)
							@click.stop=togglePicker
						>
			if store.pickable
				<Popover$popup
					popupClass='spectrum-ColorField-popup'
					anchor=$wrapper
					card=no
					open=store.open
					dismissable=(!#spaceMenuOpen)
					@open=handlePopover
					@dismiss=handleDismiss
				>
					# The card is put at the end of the page rather than inside this tag, so a key
					# pressed in it never reaches the host's own handler. Escape is listened for
					# here as well, or the picker could only be closed with the mouse.
					<div$card.spectrum-Popover.is-open.spectrum-ColorField-card
						role='dialog'
						ariaLabel=(store.label or strings.colorPicker)
						@keydown=handleKeydown
						@keydown=handleCardTab
					>
						# A field standing for one number offers the one slider that moves it. The palette,
						# the area and the space picker are all about choosing a color, which is not what
						# is being asked for here.
						if store.isNumberMode
							<ColorSlider.spectrum-ColorField-track
								channel=(store.mode == 'hue' ? 'hue' : 'alpha')
								hue=picked.hue
								x=picked.x
								y=picked.y
								alpha=picked.alpha
								colorSpace=store.colorSpace
								length='192px'
								@input=handleArea
								@change=handleArea
							>
						else
							if store.variables and store.open
								# The page's own variables, which is where a themed page's colors actually
								# live. Each one is shown with what it comes out as here, because a name on
								# its own says nothing about its color.
								<div.spectrum-ColorField-vars role='listbox' ariaLabel=strings.cssVariables>
									for name in variableMatches
										<button.spectrum-ColorField-var.spectrum-Pressable
											type='button'
											role='option'
											ariaSelected=(name == store.variableName)
											.is-picked=(name == store.variableName)
											@click.stop=pickVariable(name)
										>
											<span.spectrum-ColorField-varSwatch style="background: {colorOfVariable(name)}">
											<span.spectrum-ColorField-varName> name
									if variableMatches.length == 0
										<span.spectrum-ColorField-varNone> strings.noVariable
							if store.showsChain
								# What it goes through on the way. A theme points one name at another, and the
								# color comes from the end of that road rather than from the name typed.
								<div.spectrum-ColorField-chain>
									for step, at in store.chainSteps
										if at > 0
											<span.spectrum-ColorField-chainArrow> '→'
										<code.spectrum-ColorField-chainStep> step
									<span.spectrum-ColorField-chainArrow> '→'
									<code.spectrum-ColorField-chainStep> (store.resolved or 'nothing')
							<ColorEditor.spectrum-ColorField-editor
								value=(store.isVariable ? store.resolved : (store.isColor ? store.value : store.placeholderColor))
								label=(store.label or strings.color)
								colorSpace=store.colorSpace
								format=store.format
								variant=store.variant
								alpha=store.alpha
								palette=store.palette
								spacePicker=store.spacePicker
								eyedropper=store.eyedropper
								recent=store.recent
								recentColors=store.recentColors
								@menu=handleSpaceOpen
								@input=handleEditor
								@change=handleEditor
							>

connectStore(ColorField, ColorFieldStore)
