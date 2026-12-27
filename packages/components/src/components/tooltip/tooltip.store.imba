import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

import { BADGE_COLOR_VARIANTS } from '../badge/badge.store'

# Every color a Badge has, so the two can be matched: Spectrum's tooltip four (neutral, info,
# positive, negative), accent and notice, the fourteen named colors (Badge's own list, so they
# can't drift apart), and clear, the words alone on whatever is behind them.
export const TOOLTIP_SEMANTIC_VARIANTS = ['neutral', 'accent', 'info', 'positive', 'notice', 'negative']
export const TOOLTIP_VARIANTS = TOOLTIP_SEMANTIC_VARIANTS.concat(BADGE_COLOR_VARIANTS, ['clear'])

# Which side of its trigger it shows on. It moves to the other side when there is no room.
export const TOOLTIP_PLACEMENTS = ['top', 'bottom', 'start', 'end']

# Which edge of the trigger it lines up with on the other axis; `center` is Spectrum's plain
# placement, with the tip in the middle.
export const TOOLTIP_ALIGNMENTS = ['center', 'start', 'end']

# The workflow icon Spectrum puts before a semantic tooltip's words.
export const TOOLTIP_ICONS = { info: 'InfoCircle', positive: 'CheckmarkCircle', notice: 'AlertTriangle', negative: 'AlertDiamond' }

# Everything a Tooltip shows: a short label that names or explains the thing it is attached to.
# `<Tooltip label='Copy'> <ActionButton icon='Copy' label='Copy' hideLabel=yes>`
export const TooltipStore = types.model('TooltipStore', {
	label: types.optional(types.string, '')
	variant: types.optional(types.enumeration('TooltipVariant', TOOLTIP_VARIANTS), 'neutral')
	# A background of its own, any CSS color, in place of the variant's (whose mark stays). The
	# words go black or white, whichever reads on it.
	color: types.optional(types.string, '')
	placement: types.optional(types.enumeration('TooltipPlacement', TOOLTIP_PLACEMENTS), 'top')
	alignment: types.optional(types.enumeration('TooltipAlignment', TOOLTIP_ALIGNMENTS), 'center')
	# Spectrum's little triangle pointing at the trigger.
	tip: types.optional(types.boolean, yes)
	# How long the pointer rests on the trigger before it shows, in ms. Keyboard focus shows it at
	# once: someone tabbing along a toolbar is asking what each button is.
	delay: types.optional(types.number, 500)
	# Never shows: for a trigger whose own words already say it all, at some sizes.
	disabled: types.optional(types.boolean, no)
	open: types.optional(types.boolean, no)
	# The keys that press the trigger, shown after the label (`⌘S`). A Toolbar with `shortcuts`
	# fills it in for the controls it binds.
	shortcut: types.optional(types.string, '')
}).volatile(do
	{
		# The side it actually landed on — the placement, unless there was no room there and it
		# flipped — as Spectrum's classes name sides (`start`/`end` by the text). Written by the tag.
		landed: '' # type: string
	}
).views(do(store)
	{
		get side
			store.landed or store.placement

		get isBeside
			store.side == 'start' or store.side == 'end'

		# Spectrum's placement class. Above and below, the edge is named along the text
		# (`--top-start`); beside, by where it is on the page (`--end-top`).
		get placementClass
			const side = store.side
			return "spectrum-Tooltip--{side}" if store.alignment == 'center'
			return "spectrum-Tooltip--{side}-{store.alignment}" unless store.isBeside
			"spectrum-Tooltip--{side}-{store.alignment == 'start' ? 'top' : 'bottom'}"

		get variantClass
			store.variant == 'neutral' ? '' : "spectrum-Tooltip--{store.variant}"

		# the custom background: a class for the rules, and the color itself as a property they
		# read (an inline string, so it is there on a server-rendered page too)
		get colorClass
			store.color.trim! ? 'spectrum-Tooltip--custom' : ''

		get colorStyle
			const color = store.color.trim!
			color ? "--spectrum-tooltip-background-color-custom: {color}" : ''

		get icon
			TOOLTIP_ICONS[store.variant] or ''

		get showDelay
			Math.max(0, store.delay)

		# what lib/popover.ts needs to put it somewhere
		get placeOptions # type: { gap: number, side: string, align: string, centered: boolean }
			{
				gap: 0
				side: store.placement
				align: store.alignment == 'end' ? 'end' : 'start'
				centered: store.alignment == 'center'
			}
	}
).actions(do(store)
	{
		...storeActions(store)
		setLanded: do(side) store.landed = side or '' # type: (side: string) => void
		setOpen: do(open) store.open = !!open and !store.disabled and !!store.label # type: (open: boolean) => void
	}
)

# A TooltipStore from loose values (invalid ones are dropped instead of throwing).
export const createTooltipStore = storeFactory(TooltipStore)
