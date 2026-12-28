# All of the Search's styles: Spectrum's search CSS, copied into Imba by `bun run styles`, the
# shared tag CSS the chips are drawn with, and the tag's own rules in the "Local styles" section.
import './search.styles'
import '../../lib/press.styles'
import '../../lib/validation.styles'
import '../../lib/popover.styles'
import { SearchStore } from './search.store'
import { connectStore } from '../../lib/store-tag'
import { markFieldHelp } from '../../lib/field'
import { strings } from '../../lib/strings'
import { ClearButton } from '../clear-button/clear-button'
import { Icon } from '../icon/icon'
import { Menu, MenuItem } from '../menu/menu'
import { Popover } from '../popover/popover'
import { ProgressCircle } from '../progress-circle/progress-circle'
import { Tag } from '../tag/tag'
import { HelpText } from '../help-text/help-text'

export * from './search.store'

# Spectrum search: a field with a magnifier in it and a cross for emptying it. Its own data
# lives in a SearchStore (search.store.imba).
#
#   <Search label='Find' placeholder='Search assets' @search=(do find($1.detail.value))>
#   <Search suggestions=names @select=(do open($1.detail.value))>
#   <Search tags='red, blue' tagsRemovable tagsReorderable @tags=(do save($1.detail.tags))>
#   <Search external suggestionsLoading=waiting suggestions=fromServer>
#
# Everything beyond the field itself is optional, and each part earns its place:
#
# - **Suggestions.** Given a list, typing narrows it — matched anywhere in a word, not only at
#   its start, so "set" finds "Asset settings" — and what is left is offered in a list under
#   the field. The arrows walk it and wrap at both ends, Enter takes the row they are on, and
#   Escape shuts it. A page that filters for itself sets `external`, and its list is shown as
#   it came; while it is on its way `suggestionsLoading` shows a waiting row rather than "no
#   results", which is the difference between "there is nothing" and "we don't know yet".
# - **Chips.** A search that collects multiple terms shows them in the field as chips rather
#   than running them together in the text. Each carries a cross, and with `tagsReorderable`
#   they can be dragged into another order — which matters where the order is the query.
# - **The spinner.** While `loading`, the cross is a spinner: the search is already running,
#   so there is nothing to empty.
#
# The field is a `combobox` with the list named by `aria-controls` and the row the arrows are
# on named by `aria-activedescendant`, so focus never leaves the field and typing carries on.
# Each search needs an id of its own for its label to point at, as a TextField does. Without one
# the label was text beside the field and named nothing: the input's only name was its
# placeholder, and with no placeholder it had none.
let nextSearchId = 0

export tag Search
	#inputId = "simba-search-{++nextSearchId}"

	# The page's id when it gave one, this instance's otherwise.
	get inputId
		self.id ? "{self.id}-input" : #inputId

	def focus
		$input and $input.focus!

	def blur
		$input and $input.blur!

	get rows
		store.matches

	# What the list has to say when it has no rows: that it is waiting, or that there is
	# nothing. Both are rows of their own, which cannot be picked.
	get emptyRow
		store.suggestionsLoading ? strings.loading : strings.noResults

	def openList
		return if store.inert or !store.hasSuggestions
		return if store.open
		store.openList!
		emit('open', yes)

	def closeList
		return unless store.open
		store.closeList!
		emit('open', no)

	def report name, detail
		emit(name, detail)

	def handleInput e
		return if store.inert
		store.setValue(e.target.value)
		openList!
		report('input', { value: store.value })

	def handleFocus
		openList!

	# Picking a row: into the chips where the field collects them, into the field where it
	# does not.
	def take text
		return if store.inert
		if store.collects
			addTag(text)
		else
			store.setValue(text)
			closeList!
			report('select', { value: text })
		$input and $input.focus!

	def addTag text
		return unless store.addTag(text)
		store.clear!
		closeList!
		report('select', { value: text })
		report('tags', { tags: store.tagItems })

	# The chip reports its own `remove` as its cross is pressed, and that event would carry on
	# past the search to the page: one press, two events, the second of them about a chip rather
	# than the search. The search stops it and reports the list it is left with.
	def removeTag text, e
		e and e.stopPropagation!
		return if store.inert
		store.removeTag(text)
		report('tags', { tags: store.tagItems })

	def handleKeydown e
		return if store.inert
		if e.key == 'ArrowDown' or e.key == 'ArrowUp'
			e.preventDefault!
			openList!
			store.moveHighlight(e.key == 'ArrowDown' ? 1 : -1)
		elif e.key == 'Enter'
			e.preventDefault!
			if store.isOpen and store.hasMatches
				take(store.highlightedValue)
			elif store.value.trim!.length > 0
				report('search', { value: store.value })
		elif e.key == 'Escape'
			if store.open
				e.preventDefault!
				closeList!
		elif e.key == 'Backspace' and store.value.length == 0 and store.tagItems.length > 0
			# an empty field with chips in it: Backspace takes the last one off, which is what
			# a field full of chips does everywhere else
			e.preventDefault!
			removeTag(store.tagItems[store.tagItems.length - 1])

	# A press anywhere in the field that is not on a chip or the cross hands the keyboard to the
	# text, which is what a field full of chips has to do: the chips cover part of it.
	def handleFieldPress e
		return if store.inert
		return if e.target != $field and e.target != $input and !e.target.classList.contains('spectrum-Search-textfield')
		$input and $input.focus!

	def handleClear
		return if store.inert or store.loading
		store.clear!
		report('input', { value: '' })
		report('clear', { value: '' })
		$input and $input.focus!

	def handlePopover e
		store.set('open', !!e.detail)

	def handleDismiss
		closeList!

	# Dragging a chip into another place. The chip being dragged is remembered by its position,
	# since its words may repeat in another field on the page.
	def handleDragStart index, e
		return unless store.tagsReorderable and !store.inert
		#dragging = index
		e.dataTransfer.effectAllowed = 'move' if e.dataTransfer

	def handleDragOver index, e
		return unless store.tagsReorderable and #dragging?
		e.preventDefault!

	def handleDrop index, e
		return unless store.tagsReorderable and #dragging?
		e.preventDefault!
		store.moveTag(#dragging, index)
		#dragging = null
		report('tags', { tags: store.tagItems })

	def handleDragEnd
		#dragging = null

	get listId
		"{self.id or 'search'}-list"

	get activeId
		store.isOpen and store.hasMatches ? "{self.id or 'search'}-row-{store.boundedHighlighted}" : null

	def rendered
		markFieldHelp($help, $labelRow)
		return unless $input
		# `aria-activedescendant` and `aria-controls` have no DOM properties to write them
		# through, so they go on as attributes — and come off again, rather than being left on
		# the field as the word "null" (COMPONENT_NOTES.md, batch 11).
		if activeId
			$input.setAttribute('aria-activedescendant', activeId)
		else
			$input.removeAttribute('aria-activedescendant')
		if store.isOpen
			$input.setAttribute('aria-controls', listId)
		else
			$input.removeAttribute('aria-controls')

	def render
		<self.spectrum-Search-host.spectrum-Validated
			.is-full-width=store.fullWidth
		>
			if store.label
				# the name and its help: no box of its own until there is help, then a row (lib/field.ts)
				<span$labelRow.isn-FieldLabel-row>
					<label$fieldLabel.spectrum-FieldLabel.spectrum-Search-label for=inputId> store.label
					# a ContextualHelp the page gives the search goes beside its name (lib/field.ts)
					<span$help.isn-FieldLabel-help>
						<slot name='contextualHelp'>
			<div$field.spectrum-Search.spectrum-Search-field.{store.sizeClass}
				.spectrum-Search--quiet=store.quiet
				.spectrum-Search-host--fullHeight=store.fullHeight
				.is-disabled=store.disabled
				@pointerdown=handleFieldPress
			>
				# The state goes on Spectrum's field wrapper, not on the input and not on the host:
				# its rules are written `.spectrum-Textfield.is-invalid …`, so this is the element
				# that colors the border.
				<div.spectrum-Textfield.spectrum-Search-textfield
					.spectrum-Textfield--quiet=store.quiet
					.is-disabled=store.disabled
					.is-valid=store.isValid
					.is-invalid=store.isInvalid
				>
					# Spectrum's own magnifier, by name from the icon set.
					<Icon.spectrum-Search-icon name='Search' size='S' decorative=yes>
					<input$input.spectrum-Textfield-input.spectrum-Search-input
						id=inputId
						.has-tags=(store.tagItems.length > 0)
						type=store.inputType
						role='combobox'
						autocomplete='off'
						name=(store.name or '')
						value=store.value
						placeholder=(store.shownPlaceholder or '')
						disabled=store.disabled
						readOnly=store.readOnly
						ariaLabel=(store.label ? null : (store.ariaLabel or 'Search'))
						ariaExpanded=(store.isOpen ? 'true' : 'false')
						ariaAutoComplete='list'
						ariaInvalid=store.ariaInvalid
						@input=handleInput
						@focus=handleFocus
						@keydown=handleKeydown
					>
					# What has already been searched for, drawn inside the field at its end,
					# where they are out of the way of what is being typed. The field keeps
					# room for them, so the text never runs under them.
					if store.tagItems.length > 0
						<div.spectrum-Search-tags.spectrum-TagGroup role='list'>
							for word, index in store.tagItems
								<Tag.spectrum-Search-tag
									.spectrum-Search-tag--draggable=store.tagsReorderable
									label=word
									value=word
									listRole='listitem'
									size='S'
									removable=store.tagsRemovable
									disabled=store.inert
									draggable=(store.tagsReorderable and !store.inert)
									@dragstart=handleDragStart(index, e)
									@dragover=handleDragOver(index, e)
									@drop=handleDrop(index, e)
									@dragend=handleDragEnd
									@remove=removeTag(word, e)
								>
				# While a search is running the cross is a spinner: there is nothing to empty
				# until it comes back. An empty field shows neither.
				<span.spectrum-Search-clearButton.spectrum-Search-clear>
					if store.loading
						<ProgressCircle.spectrum-Search-spinner size='S' indeterminate=yes>
					elif store.showsClear
						<ClearButton
							size=store.size
							label=strings.clear
							disabled=store.inert
							@click=handleClear
						>
			# The list is a <Popover> with `card=no`: the card below is the search's own.
			<Popover$popup
				popupClass='spectrum-Search-popup'
				anchor=$field
				matchWidth=yes
				card=no
				open=store.isOpen
				@open=handlePopover
				@dismiss=handleDismiss
			>
				<div.spectrum-Popover.is-open.spectrum-Search-card>
					<Menu$list
						role='listbox'
						id=listId
						label=(store.label or 'Suggestions')
						roving=no
					>
						if store.hasMatches
							for word, index in rows
								<MenuItem
									label=word
									value=word
									itemRole='option'
									focused=(index == store.boundedHighlighted)
									id="{self.id or 'search'}-row-{index}"
									@pointerdown.prevent=(take(word))
								>
						else
							<MenuItem label=emptyRow itemRole='option' disabled>
			if store.shownHelp
				<HelpText.spectrum-Search-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>

connectStore(Search, SearchStore, ['value'])
