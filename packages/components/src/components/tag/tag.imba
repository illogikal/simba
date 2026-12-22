# All of the Tag's styles: Spectrum's tag CSS, copied into Imba by `bun run styles`, and the
# tag's own rules in the file's "Local styles" section.
import './tag.styles'
import { TagStore } from './tag.store'
import { connectStore } from '../../lib/store-tag'
import { Avatar } from '../avatar/avatar'
import { ClearButton } from '../clear-button/clear-button'
import { Icon } from '../icon/icon'

export * from './tag.store'

# Spectrum tag: one thing that has been chosen or applied, drawn as a chip. Its own data lives
# in a TagStore (tag.store.imba).
#
#   <Tag label='Oranges'>
#   <Tag label='Oranges' removable @remove=(do drop($1.detail.value))>
#   <Tag label='Ada Lovelace' avatar='/ada.png' size='S'>
#   <Tag label='Not found' invalid removable>
#
# Several of them go in a TagGroup (tag-group/), which lays them out, wraps them and moves
# between them with the arrow keys.
#
# A tag with a cross is a choice the reader can undo; one without is a label. The cross reports
# `remove` and takes nothing away by itself — what the tag stands for belongs to the page, so
# the page decides what happens to it.
export tag Tag
	get clearButton
		$clear

	def handleRemove e
		e.stopPropagation!
		return if store.disabled
		emit('remove', { value: store.key, label: store.label })

	def render
		<self.spectrum-Tag.{store.sizeClass}.{store.colorClass}
			style=store.ownColorStyle
			.is-selected=store.selected
			.is-emphasized=store.emphasized
			.is-invalid=store.invalid
			.is-disabled=store.disabled
			role=(store.listRole or null)
			ariaSelected=(store.picks ? (store.selected ? 'true' : 'false') : null)
			ariaDisabled=(store.disabled ? 'true' : null)
		>
			if store.showsAvatar
				<Avatar.spectrum-Tag-itemIcon.spectrum-Tag-avatar
					src=store.avatar
					label=store.label
					size='XXXS'
					disabled=store.disabled
				>
			elif store.showsIcon
				<Icon.spectrum-Tag-itemIcon.spectrum-Tag-icon
					name=store.icon
					size=(store.size == 'L' ? 'M' : 'S')
					decorative=yes
				>
			<span.spectrum-Tag-itemLabel.spectrum-Tag-label> <slot> store.label
			if store.showsClear
				<ClearButton$clear.spectrum-Tag-clearButton.spectrum-Tag-clear
					size=store.size
					label="Remove {store.label}"
					disabled=store.disabled
					@click=handleRemove
				>

connectStore(Tag, TagStore)
