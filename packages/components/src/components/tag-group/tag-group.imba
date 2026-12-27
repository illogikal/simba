# All of the TagGroup's styles: Spectrum's tag group CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './tag-group.styles'
import { TagGroupStore } from './tag-group.store'
import { connectStore } from '../../lib/store-tag'
import { tabStop } from '../../lib/tab-stop'
import { Tag } from '../tag/tag'

export * from './tag-group.store'

# Spectrum tag group: multiple tags laid out in a row, wrapping onto the next line as they run
# out of room. Its own data lives in a TagGroupStore (tag-group.store.imba).
#
#   <TagGroup tags='Oranges, Apples, Pears' removable>
#   <TagGroup tags='Oranges, Apples' invalid>   # every tag in the invalid style
#   <TagGroup tags=filters selection='multiple' @change=(do apply($1.detail.selected))>
#   <TagGroup>
#   	<Tag label='Oranges' icon='Add'>
#   	<Tag label='Ada' avatar='/ada.png'>
#
# The words can come from the store, as `tags`, or the page can write `<Tag>` children itself.
# Children win: a page that already has its own tags should not have to flatten them into a
# string first, and the group then only lays them out.
#
# The group is one tab stop, and the arrow keys move between the tags inside it, which is how a
# list of chips is got through with a keyboard. Backspace or Delete on a tag takes it away,
# where the group says they can be.
export tag TagGroup
	# The tags this group drew itself, so the keyboard can reach them. A group given children
	# leaves them to the page and moves between whatever is in the list.
	get tagElements
		Array.from(self.querySelectorAll('.spectrum-Tag'))

	def handleKeydown e
		const items = tagElements
		return if items.length == 0
		const by = switch e.key
			when 'ArrowRight', 'ArrowDown' then 1
			when 'ArrowLeft', 'ArrowUp' then -1
			else 0
		if by
			e.preventDefault!
			store.move(by)
			const next = tagElements[store.activeIndex]
			next and next.focus!
			return
		if e.key == 'Backspace' or e.key == 'Delete'
			return unless store.removable and !store.disabled
			const name = store.items[store.activeIndex]
			return unless name
			e.preventDefault!
			removed(name, null)

	# A tag reports its own `remove` as it is pressed, and that event would carry on past the
	# group to the page, which is listening for the group's: one press, two events, the first
	# of them without the list the page expects. The group stops it and says its own piece.
	def removed name, e
		e and e.stopPropagation!
		store.remove(name)
		emit('remove', { value: name, tags: store.items })
		# the keyboard stays in the list, on whatever took the removed tag's place
		const next = tagElements[store.activeIndex]
		next and next.focus!

	def picked name
		const was = store.selectedItems.join(',')
		store.select(name)
		return if store.selectedItems.join(',') == was and store.selection != 'single'
		emit('change', { value: name, selected: store.selectedItems })

	# An empty group has nothing to move between: no tab stop.
	def rendered
		tabStop(self, store.count > 0)

	def render
		<self.spectrum-TagGroup.{store.sizeClass}
			.is-disabled=store.disabled
			role=store.listRole
			tabIndex=(store.count > 0 ? 0 : -1)
			ariaLabel=(store.label or null)
			ariaMultiSelectable=(store.selection == 'multiple' ? 'true' : null)
			@keydown=handleKeydown
		>
			<slot>
				for name, index in store.items
					<Tag.spectrum-TagGroup-item
						label=name
						value=name
						size=store.size
						removable=store.removable
						emphasized=store.emphasized
						invalid=store.invalid
						selected=store.isSelected(name)
						disabled=store.disabled
						listRole=store.itemRole
						tabIndex=(index == store.activeIndex ? 0 : -1)
						@click=(store.picks and picked(name))
						@focus=store.focusAt(index)
						@remove=removed(name, e)
					>

connectStore(TagGroup, TagGroupStore)
