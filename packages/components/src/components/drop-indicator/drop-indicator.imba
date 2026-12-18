# All of the DropIndicator's styles: Spectrum's drop indicator CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './drop-indicator.styles'
import { DropIndicatorStore } from './drop-indicator.store'
import { connectStore } from '../../lib/store-tag'

export * from './drop-indicator.store'

# Spectrum drop indicator: the line that says where a dragged thing will land.
#
#   <DropIndicator>                        # between two rows
#   <DropIndicator vertical>               # between two things in a row
#   <DropIndicator label='Drop here'>
#
# All of its data lives in a DropIndicatorStore (drop-indicator.store.imba).
#
# It is drawn by whatever is handling the drag — a list that puts one between the two rows the
# pointer is between — so the component is the mark itself and nothing more: no drag handling
# of its own, nothing to press.
#
# A line with no `label` is told to a reader as nothing at all. That is deliberate: during a
# drag, where the thing will land is being said by the drag itself, and a second voice reading
# out a line in the middle of it is noise. Give it a `label` where the drop target is not
# otherwise announced, and it becomes something a reader is told about.
export tag DropIndicator
	<self.isn-DropIndicator.spectrum-DropIndicator.{store.directionClass}
		.isn-DropIndicator--vertical=store.vertical
		.isn-DropIndicator--horizontal=(!store.vertical)
		role=(store.label ? 'separator' : null)
		ariaLabel=(store.label or null)
		ariaHidden=(store.label ? null : 'true')
	>

connectStore(DropIndicator, DropIndicatorStore)
