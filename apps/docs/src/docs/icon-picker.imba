import { Icon, loadIconNames, ICON_UI_NAMES } from 'simba/icon'
import { t } from '../i18n/index'

# Most icons shown at once: the list is filtered as you type, so this is plenty.
const MAX_RESULTS = 80
let pickers = 0

# A text field for a Spectrum workflow icon name, with a dropdown of matching icons, each
# shown next to its name. Names that start with what you typed come first. With
# `iconSet='ui'` it offers Spectrum's UI icons instead (`ChevronDown100`), the names an
# `<Icon iconSet='ui'>` takes.
#
#   <IconPicker inputId='prop-button-icon' value=name placeholder='e.g. Edit' @pick=(set e.detail)>
#
# `pick` fires with an icon name when one is chosen (a click, Enter on the highlighted one,
# or typing a whole name, in any case), and with '' when the field is emptied. Keys: ↓/↑ move through the list, Enter picks, Escape
# closes the list (or clears the field when it is already closed).
# The field is an ARIA 1.2 combobox with a listbox popup (list autocomplete).
export tag IconPicker
	prop value = ''
	prop placeholder = ''
	prop inputId = ''
	prop iconSet = 'workflow'
	# the workflow pack's names, once they have loaded
	workflowNames = []
	open = no
	active = -1
	# what the user typed since the last pick; null shows `value`
	typed = null
	#listId = "spectrum-IconPicker-{++pickers}"

	def mount
		workflowNames = await loadIconNames!
		imba.commit!

	# the set's names: the UI icons are compiled in, the workflow pack's are fetched
	get names
		iconSet == 'ui' ? ICON_UI_NAMES : workflowNames

	get text
		typed ?? (value or '')

	get known
		names.includes(value)

	get matches
		const query = text.trim!.toLowerCase!
		return names.slice(0, MAX_RESULTS) unless query
		const starts = []
		const contains = []
		for name in names
			const lower = name.toLowerCase!
			if lower.startsWith(query)
				starts.push(name)
			elif lower.includes(query)
				contains.push(name)
		[...starts, ...contains].slice(0, MAX_RESULTS)

	def close
		open = no
		active = -1

	def pick name
		typed = null
		close!
		emit('pick', name)

	def typing e
		typed = e.target.value
		open = yes
		active = -1
		# pass on only a whole icon name (or nothing): a half-typed one would load a missing icon
		const exact = names.find(do $1.toLowerCase! == typed.trim!.toLowerCase!)
		emit('pick', exact) if exact
		emit('pick', '') unless typed.trim!

	def keydown e
		const count = matches.length
		if e.key == 'ArrowDown'
			e.preventDefault!
			open = yes
			active = count ? (active + 1) % count : -1
		elif e.key == 'ArrowUp'
			e.preventDefault!
			open = yes
			active = count ? (active <= 0 ? count - 1 : active - 1) : -1
		elif e.key == 'Enter' and open and active >= 0
			e.preventDefault!
			pick(matches[active])
		elif e.key == 'Escape'
			if open
				e.preventDefault!
				close!
			elif text
				pick('')

	def blur
		typed = null
		close!

	# aria-activedescendant has no plain DOM property, and `=null` would write "null"
	def rendered
		const input = $input
		return unless input
		if open and active >= 0
			input.setAttribute('aria-activedescendant', "{#listId}-{active}")
			$list..querySelector('.is-active')..scrollIntoView(block: 'nearest')
		else
			input.removeAttribute('aria-activedescendant')

	<self.spectrum-IconPicker .is-known=known>
		if known
			<span.spectrum-IconPicker-current aria-hidden='true'>
				<Icon name=value size='S' iconSet=iconSet>
		<input$input.docs-Input
			id=inputId
			type='text'
			role='combobox'
			autocomplete='off'
			spellcheck='false'
			value=text
			placeholder=placeholder
			ariaAutoComplete='list'
			ariaExpanded=(open ? 'true' : 'false')
			aria-controls=#listId
			@input=typing
			@keydown=keydown
			@pointerdown=(open = yes)
			@blur=blur
		>
		# tabindex -1: the list scrolls, but focus stays in the field (aria-activedescendant)
		# mousedown.prevent: pressing in the list (its scrollbar too) must not move focus out of
		# the field, which would close the list
		<ul$list.spectrum-IconPicker-list id=#listId role='listbox' ariaLabel='Icons' tabindex='-1' hidden=!open @mousedown.prevent>
			if open
				for name, i in matches
					# pointerdown, not click: picking must happen before the field's blur closes the list
					<li.spectrum-IconPicker-option
						id="{#listId}-{i}"
						role='option'
						ariaSelected=(i == active ? 'true' : 'false')
						.is-active=(i == active)
						@pointerdown.prevent=pick(name)
					>
						<Icon name=name size='S' iconSet=iconSet>
						<span> name
				unless matches.length
					<li.spectrum-IconPicker-empty role='presentation'> names.length ? t('iconPicker.none') : t('iconPicker.loading')
