import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const SEARCH_SIZES = ['S', 'M', 'L', 'XL']
export const SEARCH_INPUT_TYPES = ['search', 'text', 'date', 'number', 'email', 'tel', 'url']

# A list written as one string: one per line, or separated by commas.
const asList = do(text)
	return [] unless text and text.length > 0
	text.split(/[\n,]/).map(do $1.trim!).filter(do $1.length > 0)

# Everything a Search shows: the field itself, the chips for what has already been searched
# for, and the list of suggestions under it.
export const SearchStore = types.model('SearchStore', {
	value: types.optional(types.string, '')
	# Whether the field offers to empty itself. On, as on the DropZone and the other fields: a
	# search someone typed should let them take it back out.
	clearable: types.optional(types.boolean, yes)
	placeholder: types.optional(types.string, '')
	# What the field shows when it has no placeholder of its own: the value a search falls
	# back to, written where a placeholder would be so the reader can see what they will get
	# if they search for nothing.
	defaultValue: types.optional(types.string, '')
	label: types.optional(types.string, '')
	# what the field is called when there is no visible label: in a toolbar, say, where a label
	# above would take a row of its own
	ariaLabel: types.optional(types.string, '')
	size: types.optional(types.enumeration('SearchSize', SEARCH_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	# the spinner in place of the cross, for a search that is already running
	loading: types.optional(types.boolean, no)
	fullWidth: types.optional(types.boolean, no)
	# a taller field with a larger magnifier, for a search that is the whole point of a page
	fullHeight: types.optional(types.boolean, no)
	# what the field is called in a form
	name: types.optional(types.string, '')
	# what the field takes: a date field gives a date picker, a number field a number pad
	inputType: types.optional(types.enumeration('SearchInputType', SEARCH_INPUT_TYPES), 'search')
	validation: types.optional(types.enumeration('SearchValidation', VALIDATION_STATES), 'neutral')
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# What has already been searched for, as chips in the field: one per line or separated by
	# commas. A search that collects multiple terms shows them here rather than in the field.
	tags: types.optional(types.string, '')
	# each chip carries a cross that takes it off
	tagsRemovable: types.optional(types.boolean, yes)
	# the chips can be dragged into another order
	tagsReorderable: types.optional(types.boolean, no)
	# A row picked from the list becomes a chip rather than filling the field, which is what a
	# search that collects multiple terms wants.
	collects: types.optional(types.boolean, no)
	# What can be searched for, as a list: typing filters it, and what is left is offered under
	# the field. Anything already a chip is left out.
	suggestions: types.optional(types.string, '')
	# The page filters the suggestions itself — they arrive already narrowed, usually from a
	# server, so the list is shown as given rather than filtered again here.
	external: types.optional(types.boolean, no)
	# the suggestions are on their way: the list shows that it is waiting rather than that
	# there is nothing
	suggestionsLoading: types.optional(types.boolean, no)
	# the list under the field is up
	open: types.optional(types.boolean, no)
	# which row of the list the keyboard is on
	highlighted: types.optional(types.number, 0)
	# the most rows to offer at once
	limit: types.optional(types.number, 8)
}).views(do(store)
	{
		# While a search is running the cross is a spinner instead, so there is nothing to empty
		# until it comes back; an empty field shows neither.
		get showsClear
			store.clearable and !store.loading and store.value.length > 0

		get sizeClass
			"spectrum-Search--size{store.size}"

		get tagItems # type: string[]
			asList(store.tags)

		get suggestionItems # type: string[]
			asList(store.suggestions)

		get inert
			store.disabled or store.readOnly

		# What the list offers. A page that filters for itself has its list shown as it came;
		# otherwise what was typed is matched anywhere in a suggestion, not only at its start,
		# so "set" finds "Asset settings". Anything already a chip is left out either way.
		get matches # type: string[]
			const taken = new Set(store.tagItems.map(do $1.toLowerCase!))
			const left = store.suggestionItems.filter(do !taken.has($1.toLowerCase!))
			const typed = store.value.trim!.toLowerCase!
			const found = (store.external or typed.length == 0) ? left : left.filter(do $1.toLowerCase!.includes(typed))
			found.slice(0, Math.max(store.limit, 1))

		get hasSuggestions
			store.suggestionItems.length > 0 or store.external

		# whether the list has anything to offer, which is what decides between rows, "no
		# results" and the waiting row
		get hasMatches
			store.matches.length > 0

		get isOpen
			store.open and !store.inert and store.hasSuggestions

		get boundedHighlighted
			return 0 unless store.hasMatches
			Math.min(Math.max(store.highlighted, 0), store.matches.length - 1)

		get highlightedValue
			store.hasMatches ? (store.matches[store.boundedHighlighted] ?? '') : ''

		# what the field shows when it is empty: its own placeholder, or the value a search
		# falls back to
		get shownPlaceholder
			store.placeholder or store.defaultValue

		get isInvalid
			store.validation == 'invalid'

		get isValid
			store.validation == 'valid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		# the chips take room at the end of the field, so what is typed does not run under them
		get fieldStyle
			store.tagItems.length > 0 ? 'padding-inline-end: 0' : ''
	}
).actions(do(store)
	{
		...storeActions(store)
		setValue: do(value)
			store.set('value', String(value ?? ''))
			store.set('highlighted', 0)
		# type: (value: string) => unknown
		clear: do
			store.set('value', '')
			store.set('highlighted', 0)
		# type: () => unknown
		# Adds a chip, unless it is already there. Returns whether it was added.
		addTag: do(text)
			const word = String(text ?? '').trim!
			return no if word.length == 0
			return no if store.tagItems.some(do $1.toLowerCase! == word.toLowerCase!)
			store.set('tags', store.tagItems.concat([word]).join(', '))
			yes
		# type: (text: string) => boolean
		removeTag: do(text)
			const word = String(text ?? '')
			store.set('tags', store.tagItems.filter(do $1 != word).join(', '))
		# type: (text: string) => unknown
		# Moves a chip to another place in the row, which is what a drag does.
		moveTag: do(from, to)
			const items = store.tagItems
			return if from < 0 or from >= items.length
			const landing = Math.min(Math.max(to, 0), items.length - 1)
			return if landing == from
			const moved = items.slice!
			const taken = moved.splice(from, 1)[0]
			moved.splice(landing, 0, taken)
			store.set('tags', moved.join(', '))
		# type: (from: number, to: number) => unknown
		# Moves the keyboard down or up the list, wrapping at both ends.
		moveHighlight: do(by)
			const count = store.matches.length
			return if count == 0
			const next = (store.boundedHighlighted + by + count) % count
			store.set('highlighted', next)
		# type: (by: number) => unknown
		highlight: do(index)
			store.set('highlighted', index)
		# type: (index: number) => unknown
		openList: do
			store.set('open', yes)
		# type: () => unknown
		closeList: do
			store.set('open', no)
			store.set('highlighted', 0)
		# type: () => unknown
	}
)

# A SearchStore from loose values (invalid ones are dropped instead of throwing).
export const createSearchStore = storeFactory(SearchStore)
