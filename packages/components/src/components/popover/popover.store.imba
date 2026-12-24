import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { POPOVER_GAP } from '../../lib/popover'

# Which side of the anchor the popover hangs off.
export const POPOVER_PLACEMENTS = ['bottom', 'top', 'start', 'end']
# Which edge of the anchor it lines up with on the other axis. `center` is Spectrum's plain
# placement class, the one its tip points out of the middle of.
export const POPOVER_ALIGNMENTS = ['center', 'start', 'end']

# Everything a Popover is: where it goes, whether it paints a card of its own, and whether it
# is up. The content is its children.
export const PopoverStore = types.model('PopoverStore', {
	placement: types.optional(types.enumeration('PopoverPlacement', POPOVER_PLACEMENTS), 'bottom')
	alignment: types.optional(types.enumeration('PopoverAlignment', POPOVER_ALIGNMENTS), 'center')
	# the gap between the anchor and the popover, in px
	gap: types.optional(types.number, POPOVER_GAP)
	# the popover takes the anchor's width exactly (a list under a field)
	matchWidth: types.optional(types.boolean, no)
	# the popover is never narrower than its anchor (a menu under a button)
	minWidth: types.optional(types.boolean, no)
	# `no` for content that paints its own card — the popover is then position and nothing else
	card: types.optional(types.boolean, yes)
	# Spectrum's little triangle pointing back at the anchor
	tip: types.optional(types.boolean, no)
	# Escape and a press outside put it away. Off for a popover a page closes itself.
	dismissable: types.optional(types.boolean, yes)
	open: types.optional(types.boolean, no)
	# read out when the popover is a thing of its own rather than a list belonging to a field
	label: types.optional(types.string, '')
}).volatile(do
	{
		# The side it actually landed on, which is the placement unless there was no room there
		# and it flipped (lib/popover.ts). Empty until it has been placed.
		landed: '' # type: string
	}
).views(do(store)
	{
		# Spectrum writes the side and the edge as one class: `--bottom`, `--bottom-start`.
		# `center` is the bare side, which is also the only one its tip comes out of the middle
		# of, so a tip on a `start` or `end` alignment is Spectrum's own offset triangle.
		#
		# Beside the anchor Spectrum names the edge by where it is on the page, not along the
		# text: `--end-top`, `--end-bottom`. There is no `--end-start`, and a class Spectrum
		# doesn't have falls back to the tip of a popover *below* — out of the bottom, pointing
		# down, with the popover off to one side.
		#
		# It is the side the card *landed* on that is named, not the one asked for: Spectrum's
		# open card slides away from its anchor by its own distance, and a menu that flipped
		# above its button but kept `--bottom` slid down into the button, tip on the wrong edge.
		get placementClass
			const side = store.side
			return "spectrum-Popover--{side}" if store.alignment == 'center'
			return "spectrum-Popover--{side}-{store.alignment}" unless store.isBeside
			"spectrum-Popover--{side}-{store.alignment == 'start' ? 'top' : 'bottom'}"

		# on the anchor's start or end side rather than above or below it
		get side
			store.landed or store.placement

		get isBeside
			store.side == 'start' or store.side == 'end'

		get tipClass
			store.tip ? 'spectrum-Popover--withTip' : ''

		# what lib/popover.ts needs to put it somewhere, in one object
		get placeOptions
			{
				gap: store.gap
				# the placement maths knows two edges; `center` lines up with the start one and
				# is then pulled back by half the difference (lib/popover.ts)
				align: store.alignment == 'end' ? 'end' : 'start'
				centered: store.alignment == 'center'
				side: store.placement
				matchWidth: store.matchWidth
				minWidth: store.minWidth
			}
	}
).actions(do(store)
	{
		...storeActions(store)
		setOpen: do(open) store.set('open', !!open) # type: (open: boolean) => boolean
		toggle: do store.set('open', !store.open) # type: () => boolean
		setLanded: do(side) store.landed = side or '' # type: (side: string) => void
	}
)

# A PopoverStore from loose values (invalid ones are dropped instead of throwing).
export const createPopoverStore = storeFactory(PopoverStore)
