# All of the Badge's styles: Spectrum's badge CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './badge.styles'
import { BadgeStore } from './badge.store'
import { connectStore } from '../../lib/store-tag'
import { Icon } from '../icon/icon'

export * from './badge.store'

# Spectrum Badge: a small label for a state or a category. All of its data lives in a
# BadgeStore (badge.store.imba).
#
#   <Badge> "Draft"
#   <Badge variant='positive' icon='Checkmark'> "Shipped"
#   <Badge variant='negative' size='L'> "Failed"
#   <Badge variant='purple'> "Marketing"            # a color means nothing on its own
#   <Badge variant='informative' fixed='block-end'> "New"   # pinned over a card or image
#   <Badge icon='Alert' label='Needs attention'>    # icon only: the label names it for readers
#
# The six semantic variants (accent, informative, neutral, positive, notice, negative) are
# the ones a reader is meant to read as meaning; the fourteen colors tell categories apart
# and carry no meaning of their own, so never rely on color alone to say what happened.
export tag Badge
	<self.spectrum-Badge.{store.sizeClass}.{store.variantClass}.{store.fixedClass}
		style=store.ownColorStyle
	>
		if store.icon
			# the classes go on the Icon's own element: Spectrum sizes the icon through them
			<Icon.spectrum-Badge-icon
				.spectrum-Badge-icon--no-label=store.iconOnly
				name=store.icon
				size=store.size
				label=(store.iconOnly ? store.label : '')
			>
		if store.showLabel
			<span.spectrum-Badge-label>
				if store.label then store.label else <slot>

connectStore(Badge, BadgeStore)
