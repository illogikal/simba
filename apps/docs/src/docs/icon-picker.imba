import { Icon, loadIconNames, ICON_UI_NAMES } from 'simba/icon'
import { ComboBox } from 'simba/combo-box'

# The field for an icon name on a docs page: simba's own ComboBox, offering every icon of the
# set by name, with the chosen icon drawn beside the field. With `iconSet='ui'` it offers
# Spectrum's UI icons instead (`ChevronDown100`), the names an `<Icon iconSet='ui'>` takes.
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
	prop iconSet = 'workflow'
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

	def mount
		workflowNames = await loadIconNames!
		imba.commit!

	# the set's names: the UI icons are compiled in, the workflow pack's are fetched
	get names
		iconSet == 'ui' ? ICON_UI_NAMES : workflowNames

	# one per line: the ComboBox reads its options that way when the text holds a line break
	get options
		return names.map(do(name) "{name}\n").join('') if using
		known ? "{value}\n" : ''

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
		names.includes(value)

	# The ComboBox's own `change` (a row picked) and `input` (typing) carry a detail; the
	# native events of the input inside it bubble up as well, without one, and are skipped.
	def picked e
		const detail = e.detail
		return unless detail and typeof detail.value == 'string'
		typed = null
		emit('pick', detail.value)

	def typing e
		const detail = e.detail
		return unless detail and typeof detail.text == 'string'
		typed = detail.text
		const text = typed.trim!.toLowerCase!
		return emit('pick', '') unless text
		const exact = names.find(do(name) name.toLowerCase! == text)
		emit('pick', exact) if exact and exact != value

	<self.docs-IconPicker .is-known=known @focusin=startUsing @pointerdown.capture=startUsing @focusout=stopUsing>
		<ComboBox.docs-IconPicker-field
			options=options
			value=(value or '')
			text=(typed ?? (value or ''))
			placeholder=placeholder
			loading=(iconSet != 'ui' and !workflowNames.length)
			@change=picked
			@input=typing
		>
		if known
			<span.docs-IconPicker-current aria-hidden='true'>
				<Icon name=value size='S' iconSet=iconSet>
