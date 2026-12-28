# All of the FontField's styles: its own rules, plus the text field's, which it is built on.
import './font-field.styles'
# the token rows are real buttons, so they press like every other button of ours
import '../../lib/press.styles'
import '../text-field/text-field.styles'
import { FONT_EXTRA_FACETS, FONT_FACET_MORE, FONT_FACET_NONE, FontFieldStore } from './font-field.store'
import { connectStore } from '../../lib/store-tag'
import { strings } from '../../lib/strings'
import { TextField } from '../text-field/text-field'
import { ClearButton } from '../clear-button/clear-button'
import { Popover, createPopoverStore } from '../popover/popover'
import { declared, names, referenceChain, resolve, variableNameIn } from '../../lib/css-vars'
import { ActionGroup, createActionGroupStore } from 'simba/action-group'
import { ActionButton, createActionButtonStore } from 'simba/action-button'
import { Icon } from '../icon/icon'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './font-field.store'

# A typeface, built the way the ColorField and the SpacingField are: a text field with a control
# at the end of it that opens a list of tokens.
#
#   <FontField label='Heading' family='var(--spectrum-serif-font-family-stack)'>
#   <FontField label='Body' variables>
#   <FontField facet='weight' weight='var(--spectrum-bold-font-weight)'>
#
# All of its data lives in a FontFieldStore (font-field.store.imba).
#
# **One field, five parts.** A typeface is not one value: family, weight, size, style and line
# height are set together and only make sense together, so by default the field draws all five,
# one row each, with a line of sample text under them set in whatever they currently hold. A
# `facet` narrows it to a single part for somewhere that has only one to give — a table of
# override hooks, where each row is one `--mod-*` name and that name is a weight *or* a family,
# never both.
#
# **What is typed is what is kept**, as on the SpacingField: `font-weight` is a number and a
# stepper would hold it, but most of the weights in a themed page are not numbers, they are
# names. Flattening `var(--spectrum-bold-font-weight)` to `700` would cut the value off from the
# theme it came from.


export tag FontField
	# the last variable list worked out, and what was typed when it was
	#varCache = null
	# what was last resolved, so the work is not redone every render for values that have not moved
	#lastLookedUp = null

	# The variables on offer for the open part, narrowed by whatever is in its field. Capped: a
	# themed page declares thousands — Spectrum's own type ramp is a few hundred on its own —
	# and nobody reads past the first screenful.
	get variableMatches
		# The popover's card stays in the page when it is shut, so without this every font field
		# on a page builds and keeps rows nobody is looking at.
		return [] unless store.variables and store.open
		const facet = store.openFacet
		const typed = store.valueFor(facet).trim!
		const looking = typed.startsWith('--') or typed.startsWith('var(')
		# Nothing resolves against an element the page has not taken in yet, and an empty answer
		# from that moment must not be remembered: it would be the answer for ever.
		return [] unless self.isConnected
		const key = looking ? typed : ''
		const cacheKey = "{facet}|{key}"
		return #varCache.list if #varCache and #varCache.key == cacheKey
		# Only the ones that can work for this part. A theme declares plenty that cannot — a
		# color, a duration, a length where a family belongs — and offering those is offering
		# something that cannot be used.
		const found = []
		for name in names(document, key)
			break if found.length >= 60
			found.push(name) if fitsFacet(facet, resolve(self, name))
		#varCache = { key: cacheKey, list: found }
		found

	# Whether a value could be what this part is asking for. Deliberately loose: the point is to
	# keep a duration out of a font-family row, not to validate CSS.
	def fitsFacet facet, value
		const raw = String(value or '').trim!
		return no unless raw
		if facet == 'size'
			return /^-?[\d.]+(px|rem|em|%|pt|ch|ex|vw|vh|vmin|vmax)$/.test(raw) or raw == '0'
		if facet == 'weight'
			return /^[1-9]00$/.test(raw) or ['normal', 'bold', 'lighter', 'bolder'].indexOf(raw) >= 0
		if facet == 'style'
			return /^(normal|italic|oblique)/.test(raw)
		if facet == 'lineHeight'
			return /^[\d.]+$/.test(raw) or /^[\d.]+(px|rem|em|%)$/.test(raw)
		# A family is a stack: anything that is not plainly one of the others.
		!/^-?[\d.]+(px|rem|em|%|s|ms|deg)$/.test(raw)

	# What a name comes out as on this element. Everything is read against the field itself, not
	# the document, because a page can redefine a token on an ancestor and the field has to show
	# what is true where it sits.
	def valueOfVariable name
		resolve(self, name)

	# Works out what each part comes out as, and keeps it on the store so the rows can show it.
	# Only the parts holding a variable have anything to say: `12px` already shows its answer.
	def lookUpVariable
		return unless self.isConnected
		const pairs = []
		const signature = []
		for facet in store.facetList
			const name = store.variableOf(facet)
			signature.push("{facet}:{name}")
			continue unless name
			const value = resolve(self, name)
			pairs.push("{facet}={value}") if value
		const key = signature.join('|')
		return if #lastLookedUp == key and store.resolved
		#lastLookedUp = key
		store.setResolved(pairs.join(';'))

	def rendered
		lookUpVariable!

	def handleInput facet, e
		const input = e.target
		return unless input
		store.setFacet(facet, input.value)
		emit('input', { facet: facet, value: input.value })

	def handleChange facet, e
		const input = e.target
		return unless input
		store.setFacet(facet, input.value)
		emit('change', { facet: facet, value: input.value })

	def handleClear facet
		store.clearFacet(facet)
		emit('change', { facet: facet, value: '' })

	def toggleList facet
		
		if store.openFacet == facet
			store.closeList!
		else
			store.openList(facet)
		emit('open', { facet: store.openFacet, open: store.open })

	# A keyword goes in as itself. No `var()` around it: `bold` is a value CSS already knows, and
	# wrapping it would make a variable reference to a name nothing declares.
	# One of the extra properties, chosen from the list behind the last button: the card becomes
	# that property's own values, in the same popover, so choosing and setting are one gesture.
	def openExtra facet
		store.openList(facet)
		emit('open', { facet: facet, open: yes })

	def chooseAgain
		store.chooseAgain!
		emit('open', { facet: FONT_FACET_MORE, open: yes })

	# Empties one part and leaves the list open, so a wrong pick can be undone and another made
	# without opening it again.
	# The box both sets the part and narrows what is under it. Two jobs, because they are the
	# same gesture: what is typed is the value, and it is also what the reader is looking for.
	def handleEntry facet, e
		const input = e.target
		return unless input
		store.setFacet(facet, input.value)
		store.setQuery(input.value)
		emit('input', { facet: facet, value: input.value })

	def clearFacet facet
		store.clearFacet(facet)
		#lastLookedUp = null
		emit('change', { facet: facet, value: '' })

	def pickKeyword facet, word
		store.setFacet(facet, word)
		store.closeList!
		#lastLookedUp = null
		emit('change', { facet: facet, value: word })
		emit('open', { facet: FONT_FACET_NONE, open: no })

	def pick facet, name
		const value = "var({name})"
		store.setFacet(facet, value)
		store.closeList!
		#lastLookedUp = null
		emit('change', { facet: facet, value: value })
		emit('open', { facet: FONT_FACET_NONE, open: no })

	def handleDismiss
		return unless store.open
		store.closeList!
		emit('open', { facet: FONT_FACET_NONE, open: no })

	def handlePopover e
		return if e.detail
		handleDismiss!

	def handleKeydown e
		return unless e.key == 'Escape' and store.open
		e.stopPropagation!
		handleDismiss!

	# A tag field, not a getter: a getter calling `createActionGroupStore` hands back a brand new
	# store on every read, so the group would forget which facet was picked between renders.
	actionGroup = createActionGroupStore({ label: 'Text formatting', compact: yes })
	# one store per facet button, so the group can show which one is being edited
	facetButtons = {}

	# The button for a facet, made once and kept, so pressing one does not rebuild the row.
	def buttonFor facet
		facetButtons[facet] ||= createActionButtonStore({ item: yes, quiet: yes })
		# The part at fault says so on its own button. Through `icon`, which the ActionButton
		# already has, rather than a class: a component sets its own classes on `<self>`, so one
		# passed in from out here is replaced on the next render and never lands at all.
		# No `label` and no `icon` on the store: ActionButton draws `<slot>` inside its label span
		# only when it has neither — with either one set it is an icon-only button and the slot
		# never renders. The name, the value and the alert are all drawn as children instead.
		facetButtons[facet].update({ selected: store.openFacet == facet, size: store.size })
		facetButtons[facet]

	# Made once and kept. A getter that calls `createPopoverStore` hands back a new store on every
	# read, which is a fresh store many times a second: whatever the popover works out for
	# itself — where it fits, which way it flipped — is thrown away each render.
	# `#popover`, not `popover`: a tag's `popover` is the DOM's own property of that name — the
	# one the HTML Popover API reads — so a store assigned to it never becomes a field, and the
	# first call on it fails with `update is not a function` from a line that looks right.
	#popover = createPopoverStore({ alignment: 'start', matchWidth: yes, card: no })

	get popoverStore
		#popover.update({ open: store.open })
		#popover


	def render
		<self.spectrum-FontField-host
			.is-full-width=store.fullWidth
			.spectrum-FontField--single=(!store.isComposite)
			.is-open=store.open
			.is-invalid=store.isInvalid
			.is-disabled=store.disabled
			@keydown=handleKeydown
		>
			<div$wrapper.spectrum-FontField.{store.sizeClass}>
				if store.showsGroupLabel
					<div.spectrum-FontField-groupLabel> store.label
				
				# The buttons and the sample, in one box that reads as a field: the same border,
				# radius and background a TextField has, so a row of these does not look like a
				# toolbar that happens to sit above some text.
				<div$frame.spectrum-FontField-frame>
					# A disabled field's buttons are disabled too: the group passes it to each one
					# (action-button.store.imba, `isDisabled`). They used to stay pressable.
					<ActionGroup store=actionGroup disabled=store.disabled>
						for facet in store.facetList
							# `item=yes`, not a class. The class it stands for lands on the button's
							# *host* wrapper, which this tag cannot reach from out here, so setting
							# `.spectrum-ActionGroup-item` by hand puts it on the button element,
							# where the group's rules never look. A bare `item` sets nothing at all.
							<ActionButton
								store=buttonFor(facet)
								key=facet
								item=yes
								@click=toggleList(facet)
							>
								# No `label` on the store and none here: ActionButton draws `<slot>`
								# inside its label span only when it has neither a label nor an
								# icon — with either, it is an icon-only button and the slot never
								# renders. The name, the value and the alert are children instead.
								<span.spectrum-FontField-buttonName>
									if store.facetInvalid(facet)
										<Icon.spectrum-FontField-buttonAlert name='AlertTriangle' size='S'>
									<span.spectrum-FontField-buttonLabel> store.labelOf(facet)
								# What the part holds, under its name. A button that says only
								# "Weight" is one you have to open to learn anything from.
						# The last button of the group: the rest of typography, behind one press. It
						# carries a count rather than a dot, because which of the ten are set is the
						# thing worth knowing before opening it.
						if store.showsExtra
							<ActionButton
								store=buttonFor(FONT_FACET_MORE)
								key='more'
								item=yes
								icon='More'
								label=(store.extraSet.length ? "{strings.more} ({store.extraSet.length})" : strings.more)
								@click=toggleList(FONT_FACET_MORE)
							>
					# The five parts are only worth setting together because of what they add up to,
					# so what they add up to is drawn.
					if store.isComposite and store.showsSample
						<div.spectrum-FontField-sample style=store.sampleStyle> store.sample
			# Under the frame, which is where they go now that the rows are gone. The error names
			# the part at fault and what is wrong with it, in the words `lib/strings` holds, so an
			# app in another language changes them once rather than per field.
			if store.showsHelp
				<div.spectrum-FontField-help> store.helpText
			if store.showsError
				<div.spectrum-FontField-error> store.errorLine
			if store.pickable
				<Popover$popup
					# The frame, not the sample: the sample is drawn only for a composite field with
					# `showSample` on, and anchoring to an element that may not exist put the list
					# in the top-left corner of the page, four pixels from each edge, with nothing
					# to say it had gone wrong. The frame is always there and is the width the
					# list is matching anyway.
					anchor=$frame
					store=popoverStore
					@open=handlePopover
					@dismiss=handleDismiss
				>
					# The card is put at the end of the page rather than inside this tag, so a key
					# pressed in it never reaches the host's own handler. Escape is listened for
					# here as well, or the list could only be shut with the mouse.
					<div.spectrum-Popover.is-open.spectrum-FontField-card
						role='dialog'
						ariaLabel=store.labelOf(store.openFacet)
						@keydown=handleKeydown
					>
						if store.isChoosing
							# The ten, as a list to pick from. Picking one swaps this card for
							# that property's own values, which is the same control every facet
							# of the group gets — there is no second kind of control here.
							<div.spectrum-FontField-extras role='listbox' ariaLabel=strings.moreTypography>
								for facet in FONT_EXTRA_FACETS
									<button.spectrum-FontField-extra.spectrum-Pressable
										type='button'
										role='option'
										ariaSelected=(!!store.valueFor(facet))
										.is-set=(!!store.valueFor(facet))
										@click.stop=openExtra(facet)
									>
										<Icon.spectrum-FontField-extraIcon name=store.iconOf(facet) size='S'>
										<span.spectrum-FontField-extraName> store.labelOf(facet)
										<span.spectrum-FontField-extraValue> (store.valueFor(facet) or store.propertyOf(facet))
						if store.isExtraFacet(store.openFacet)
							# Back to the ten, so one press into a property is one press out of it.
							<button.spectrum-FontField-back.spectrum-Pressable type='button' @click.stop=chooseAgain>
								# The real chevron, turned left by Spectrum's own class rather than
								# drawn as a `‹` in CSS: the mark is the same one the table, the
								# accordion and the breadcrumbs use, so it matches them at every
								# size and in every theme.
								<svg.spectrum-FontField-backIcon.spectrum-UIIcon.spectrum-UIIcon-ChevronLeft100
									viewBox=uiIconBox('ChevronLeft100')
									focusable='false'
									aria-hidden='true'
								>
									for part in uiIcon('ChevronLeft100')
										<path d=part.d transform=part.transform
											.spectrum-UIIcon--medium=(part.scale == 'medium')
											.spectrum-UIIcon--large=(part.scale == 'large')
										>
								<span.spectrum-FontField-backLabel> 'More typography'
						unless store.isChoosing
							# Type or pick, in one place. The field's thesis is that what is typed
							# is kept, and a list of rows cannot hold `1.5rem`, `calc(…)`, a font
							# stack or `oblique 14deg` — all of which belong in these parts.
							<div.spectrum-FontField-entry>
								<TextField$entry.spectrum-FontField-entryField
									value=store.valueFor(store.openFacet)
									label=''
									placeholder=store.propertyOf(store.openFacet)
									size='S'
									fullWidth=yes
									autoComplete='off'
									# the list's own Clear row empties this part, so a cross in
									# the box would be the same offer twice
									clearable=yes
									quiet=yes
									ariaLabel="{store.labelOf(store.openFacet)}, type or choose"
									@input=handleEntry(store.openFacet, e)
									@change=handleEntry(store.openFacet, e)
								>
								# What a variable in the box comes out as here. A name says nothing
								# about its value, which is the whole reason this line exists.
								if store.isVariableFacet(store.openFacet) and store.resolvedOf(store.openFacet)
									<div.spectrum-FontField-entryResolved> store.resolvedOf(store.openFacet)
						# if store.showsClear
						# 	# The only way to empty a part. With the text rows gone there is no
						# 	# field to select and delete in, so without this a part can be changed
						# 	# but never taken back out.
						# 	<button.spectrum-FontField-clearRow.spectrum-Pressable
						# 		type='button'
						# 		@click.stop=clearFacet(store.openFacet)
						# 	>
						# 		<span.spectrum-FontField-clearLabel>
						# 			"Clear the {store.propertyOf(store.openFacet)}"
						# 		<span.spectrum-FontField-clearValue> store.valueFor(store.openFacet)
						unless store.isChoosing
							<div.spectrum-FontField-scale role='listbox' ariaLabel='Type scale'>
								for name in store.scaleMatching(store.openFacet)
									<button.spectrum-FontField-token.spectrum-Pressable
										type='button'
										role='option'
										ariaSelected=(name == store.variableOf(store.openFacet))
										.is-picked=(name == store.variableOf(store.openFacet))
										@click.stop=pick(store.openFacet, name)
									>
										# Each row is drawn in the thing it stands for: a weight row
										# set in that weight, a family row in that family. A column of
										# names tells a reader nothing; a column of samples is the
										# scale itself.
										<span.spectrum-FontField-tokenSample
											style="{store.propertyOf(store.openFacet)}: var({name})"
										> 'Ag'
										<span.spectrum-FontField-tokenName> name
										<span.spectrum-FontField-tokenValue> valueOfVariable(name)
							if store.keywordsMatching(store.openFacet).length
								# What CSS itself offers for this part, which is most of it: Spectrum
								# has no oblique, no weight under 300 and no generic family at all.
								<div.spectrum-FontField-keywords role='listbox' ariaLabel='CSS keywords'>
									for word in store.keywordsMatching(store.openFacet)
										<button.spectrum-FontField-keyword.spectrum-Pressable
											type='button'
											role='option'
											ariaSelected=(word == store.keywordOf(store.openFacet))
											.is-picked=(word == store.keywordOf(store.openFacet))
											@click.stop=pickKeyword(store.openFacet, word)
										>
											<span.spectrum-FontField-keywordSample
												style="{store.propertyOf(store.openFacet)}: {word}"
											> 'Ag'
											<span.spectrum-FontField-keywordName> word
							if store.variables
								# The page's own variables, which is where a themed page's type
								# actually lives — Spectrum's whole type ramp included.
								<div.spectrum-FontField-vars role='listbox' ariaLabel='CSS variables'>
									for name in variableMatches
										<button.spectrum-FontField-var.spectrum-Pressable
											type='button'
											role='option'
											ariaSelected=(name == store.variableOf(store.openFacet))
											.is-picked=(name == store.variableOf(store.openFacet))
											@click.stop=pick(store.openFacet, name)
										>
											<span.spectrum-FontField-varName> name
											<span.spectrum-FontField-varValue> valueOfVariable(name)

connectStore(FontField, FontFieldStore)
