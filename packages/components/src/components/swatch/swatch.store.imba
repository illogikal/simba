import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const SWATCH_SIZES = ['XS', 'S', 'M', 'L']
export const SWATCH_SHAPES = ['square', 'rectangle']
export const SWATCH_ROUNDING = ['none', 'default', 'full']
export const SWATCH_BORDERS = ['default', 'light', 'none']

# Everything a Swatch shows: one colour, or one image, as a small block the reader can pick.
# Add a field per attribute; `<Swatch color='#f50' size='L'>` sets it.
export const SwatchStore = types.model('SwatchStore', {
	# The colour it shows, in any form CSS takes: '#f50', 'rgb(255 85 0)', 'var(--brand)'.
	color: types.optional(types.string, '')
	# An image in place of a colour, for a pattern or a photo. A swatch shows one or the other.
	image: types.optional(types.string, '')
	# What the colour is called, read out in place of the value: 'Celery' rather than '#4bcf7f'.
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('SwatchSize', SWATCH_SIZES), 'M')
	# A square by default; a rectangle where it stands beside a name, as a row in a list.
	shape: types.optional(types.enumeration('SwatchShape', SWATCH_SHAPES), 'square')
	rounding: types.optional(types.enumeration('SwatchRounding', SWATCH_ROUNDING), 'default')
	# The outline around it. A light one is for a swatch on a dark background; none at all is
	# for a swatch that sits in a grid of its own, where every edge is another swatch.
	border: types.optional(types.enumeration('SwatchBorder', SWATCH_BORDERS), 'default')
	selected: types.optional(types.boolean, no)
	# No colour at all — "none", a transparent fill — which Spectrum draws as a slash.
	nothing: types.optional(types.boolean, no)
	# Several things are picked and they are not all the same colour, which Spectrum draws as a
	# dash. It is not a colour of its own: it says "it depends which one".
	mixed: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# What it stands for, where the colour shown is not the thing itself (a token name, an id).
	value: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Swatch--size{store.size}"

		get shapeClass
			store.shape == 'rectangle' ? 'spectrum-Swatch--rectangle' : ''

		get roundingClass
			switch store.rounding
				when 'none' then 'spectrum-Swatch--roundingNone'
				when 'full' then 'spectrum-Swatch--roundingFull'
				else ''

		get borderClass
			switch store.border
				when 'light' then 'spectrum-Swatch--lightBorder'
				when 'none' then 'spectrum-Swatch--noBorder'
				else ''

		get showsImage
			!store.nothing and !store.mixed and store.image.length > 0

		# What it stands for: its value where one was given, then its name, then the colour
		# itself, so a page that gave only a colour still gets something it can match on.
		get key
			store.value or store.label or store.color

		# What it is read out as. A swatch with no name of its own is read as its colour, which
		# is little use to anybody but is better than an unnamed button.
		get accessibleLabel
			return 'Mixed' if store.mixed
			return 'None' if store.nothing
			store.label or store.color or 'Swatch'

		# What the fill is painted with. Spectrum's CSS paints the colour behind the fill, taking
		# it from --spectrum-picked-color, so the colour goes in as a variable rather than as a
		# background of its own. An image is a real picture inside the fill instead.
		get fillStyle
			return '' if store.nothing or store.mixed or store.showsImage
			store.color ? "--spectrum-picked-color: {store.color}" : ''
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A SwatchStore from loose values (invalid ones are dropped instead of throwing).
export const createSwatchStore = storeFactory(SwatchStore)
