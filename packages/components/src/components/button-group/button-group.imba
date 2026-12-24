# All of the ButtonGroup's styles: Spectrum's button group CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './button-group.styles'
import { ButtonGroupStore } from './button-group.store'
import { connectStore } from '../../lib/store-tag'

export * from './button-group.store'

# Spectrum button group: the buttons at the end of a dialog, a form, a card — the ones that
# belong together and are read as a set. Its own data lives in a ButtonGroupStore
# (button-group.store.imba). The buttons are its children.
#
#   <ButtonGroup>
#       <Button variant='accent' label='Save'>
#       <Button treatment='outline' label='Cancel'>
#
#   <ButtonGroup vertical>                      # stacked, for a narrow column
#   <ButtonGroup size='L'>                       # every button in it L
#   <ButtonGroup alignment='end' label='Form actions'>
#
# This is not an action group: these are full buttons with words, each doing its own thing, and
# nothing here is selected or toggled. The group sets the spacing, the direction and where the
# buttons sit, and marks each child as an item so Spectrum's rules reach it.
#
# Marking the children is done here rather than asked of the page, because the class is
# Spectrum's own plumbing (`flex-shrink: 0`, so a long label does not squeeze its neighbours)
# and forgetting it looks like a layout bug rather than a missing class.
export tag ButtonGroup
	get items
		Array.from($group.children)

	# Spectrum's spacing rules reach the buttons through this class. The children are the
	# page's own tags, so it is put on them after each render rather than written into markup.
	def rendered
		const size = store.itemSize
		for item in items
			item.classList.add('spectrum-ButtonGroup-item')
			# Spectrum sizes a group's buttons from the group. `M` puts nothing on them, so a group
			# left at its default doesn't undo a size a button was given on its own.
			if size and item.store and item.store.size != size
				item.store.set('size', size)

	<self.spectrum-ButtonGroup-host>
		# the group is an element of its own rather than the tag's: on <self>, Imba sets `role`
		# and `aria-label` as properties, which no attribute selector or test can see
		<div$group.spectrum-ButtonGroup.{store.sizeClass}
			.spectrum-ButtonGroup--vertical=store.vertical
			role='group'
			ariaLabel=(store.label or null)
			style=store.alignmentStyle
		>
			<slot>

connectStore(ButtonGroup, ButtonGroupStore)
