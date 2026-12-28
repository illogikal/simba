import { loadIconNames, ICON_UI_NAMES } from 'simba/icon'
import { ComboBox } from 'simba/combo-box'
import { Picker } from 'simba/picker'
import { defaultIconPack, getIconPack, iconPacks, splitIconName } from 'simba/icon-packs'
import { t } from '../i18n/index'

# The packs the docs register beside Spectrum's (main.imba), whose names the library menu
# shows in the page's language (`docs.iconLibrary.packs`); any other pack by its own name.
const KNOWN_LIBRARIES = ['ui', 'lucide', 'tabler', 'phosphor', 'flags', 'flags-square', 'spinners']

# the menu's value for Spectrum's own icons: a Picker row needs a value, and no pack is called this
const SPECTRUM = '@spectrum'

def libraryName pack
	KNOWN_LIBRARIES.includes(pack) ? t("docs.iconLibrary.packs.{pack}") : pack

# A ComboBox draws every row it is given, and Phosphor alone has some 9,000 names: the list
# shows the names that match what's typed, this many at most.
const MOST_ROWS = 200

# The field for an icon name on a docs page: simba's own ComboBox, offering every icon of the
# library by name, each row drawing its icon before its name, and the chosen icon drawn inside
# the field (the ComboBox's `icon`).
#
# A menu before the field picks the library: Spectrum's workflow icons, Spectrum's UI icons
# (`ui:ChevronDown100`), or one of the other packs the page has registered — Lucide, Tabler,
# Phosphor, the flags, the spinners. A name from another pack is passed on with its
# pack before the colon (`lucide:rocket`), which is what an <Icon> takes; the library follows
# the name it is given, so a preset with `phosphor:rocket-bold` opens on Phosphor.
#
#   <IconPicker value=name placeholder='e.g. Edit' @pick=(set e.detail)>
#
# `pick` fires with an icon name when one is chosen from the list, or as soon as the field
# holds a whole name (in any case), so the preview follows the typing; and with '' when the
# field is emptied. A half-typed name is not passed on: it would ask for an icon that does
# not exist. The rows are names only: a ComboBox row draws a label, not an icon.
export tag IconPicker
	prop value = ''
	prop placeholder = ''
	# the workflow pack's names, once they have loaded
	workflowNames = []
	# what was typed since the last pick; null shows `value`. The ComboBox reads its text
	# from `value` only when it mounts, so the field's text is passed down here: a Reset or a
	# preset that changes the icon then shows in the field too.
	typed = null
	# A ComboBox draws all its rows even while the list is shut, and the workflow set has some
	# 400 names: drawn on every page with an icon field, that made each page load slower by about
	# 1,700 elements. So the whole list is handed over only while the field is in use (focused, or
	# being pressed), and otherwise just the one name it shows.
	using = no
	# the library chosen in the menu, while no name from it has been picked yet; otherwise the
	# library is the one the name says
	chosen = null
	# other packs' names, by pack, once fetched
	packNames = {}

	def mount
		workflowNames = await loadIconNames!
		imba.commit!

	# '' for Spectrum's own; a pack's name for another
	get library
		return chosen if chosen != null
		const split = splitIconName(value or '')
		(value or '').includes(':') and split.pack != defaultIconPack! ? split.pack : ''

	# Spectrum's UI icons are compiled in rather than a pack, so they are added by hand, second
	get libraries
		['ui'].concat(iconPacks!.filter(do $1 != defaultIconPack! and $1 != 'ui'))

	get libraryOptions
		["{SPECTRUM}={t('docs.iconLibrary.spectrum')}"].concat(libraries.map(do "{$1}={libraryName($1)}")).join('\n')

	def chooseLibrary e
		const picked = e.detail and typeof e.detail.value == 'string' ? e.detail.value : null
		return if picked == null
		chosen = picked == SPECTRUM ? '' : picked
		typed = ''
		loadPack(chosen)

	def loadPack pack
		return if !pack or pack == 'ui' or packNames[pack]
		packNames[pack] = []
		const names = await getIconPack(pack)..names!
		packNames[pack] = names or []
		imba.commit!

	# the library's names, bare: the UI icons are compiled in, the others are fetched
	get names
		const pack = library
		return ICON_UI_NAMES if pack == 'ui'
		if pack
			loadPack(pack)
			return packNames[pack] or []
		workflowNames

	# the name as the field shows it, without its pack
	get bare
		const v = value or ''
		library and v.startsWith("{library}:") ? v.slice(library.length + 1) : v

	# what a bare name from the list is passed on as
	def full name
		library ? "{library}:{name}" : name

	# One per line, `value=label`: the ComboBox reads its options that way. Only the names that
	# match what's typed, and no more than MOST_ROWS of them.
	get options
		if using
			const text = (typed ?? '').trim!.toLowerCase!
			const all = names
			const matching = text ? all.filter(do $1.toLowerCase!.includes(text)) : all
			return matching.slice(0, MOST_ROWS).map(do(name) "{full(name)}={name}\n").join('')
		known ? "{value}={bare}\n" : ''

	# drawn at once, not on the next frame: typing straight into the field (a paste, a test's
	# fill) sends its first `input` right after the focus, and the ComboBox, finding no rows
	# yet, would shut the list
	def startUsing
		return if using
		using = yes
		render!

	def stopUsing
		typed = null
		using = no

	get known
		names.includes(bare) and (value or '') == full(bare)

	# The ComboBox's own `change` (a row picked) and `input` (typing) carry a detail; the
	# native events of the input inside it bubble up as well, without one, and are skipped.
	def picked e
		const detail = e.detail
		return unless detail and typeof detail.value == 'string'
		typed = null
		chosen = null
		emit('pick', detail.value)

	def typing e
		const detail = e.detail
		return unless detail and typeof detail.text == 'string'
		typed = detail.text
		const text = typed.trim!.toLowerCase!
		return emit('pick', '') unless text
		const exact = names.find(do(name) name.toLowerCase! == text)
		emit('pick', full(exact)) if exact and full(exact) != value

	<self.docs-IconPicker .is-known=known>
		if libraries.length
			<Picker.docs-IconPicker-library
				label=t('docs.iconLibrary.label')
				options=libraryOptions
				value=(library or SPECTRUM)
				@change.stop=chooseLibrary
				fullWidth=yes
			>
		<div.docs-IconPicker-row @focusin=startUsing @pointerdown.capture=startUsing @focusout=stopUsing>
			<ComboBox.docs-IconPicker-field
				label=t('docs.iconName.label')
				options=options
				value=(value or '')
				text=(typed ?? bare)
				placeholder=(library ? t('docs.iconLibrary.search', { library: libraryName(library) }) : placeholder)
				loading=(library == 'ui' ? no : (library ? !(packNames[library] or []).length : !workflowNames.length))
				optionIcon='{value}'
				icon=(known ? value : '')
				fullWidth=yes
				@change=picked
				@input=typing
			>
