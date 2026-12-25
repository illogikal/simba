import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'

# Spectrum's thumbnail sizes, in its own units (100 is a 24px square at medium scale, 1000 is
# 56px). `size` takes any number and is drawn at the nearest one, so `size=150` is a 200.
export const THUMBNAIL_SIZES = [50, 75, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]

# Everything a Thumbnail shows: a small square preview of an image, a layer or a color.
# `<Thumbnail src='/a.png' alt='Sunset'>`, `<Thumbnail size=300 layer selected>`.
export const ThumbnailStore = types.model('ThumbnailStore', {
	src: types.optional(types.string, '')
	# What the picture shows, for a reader who can't see it. Empty marks it decorative, which is
	# right when a label beside it already says the same (a row in a list).
	alt: types.optional(types.string, '')
	size: types.optional(types.number, 500)
	# The picture fills the square and is cropped, rather than fitting inside it.
	cover: types.optional(types.boolean, no)
	# Drawn as a layer in a layers panel: a frame round it, and the selected state to go with it.
	layer: types.optional(types.boolean, no)
	# A color behind the picture, in place of the checkerboard that shows through transparency.
	background: types.optional(types.string, '')
	selected: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# The Spectrum size nearest to the one asked for.
		get shownSize
			let best = THUMBNAIL_SIZES[0]
			for size in THUMBNAIL_SIZES
				best = size if Math.abs(size - store.size) < Math.abs(best - store.size)
			best

		get sizeClass
			"spectrum-Thumbnail--size{store.shownSize}"

		get backgroundStyle
			store.background ? "background-color: {store.background}" : ''

		get decorative
			!store.alt
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A ThumbnailStore from loose values (invalid ones are dropped instead of throwing).
export const createThumbnailStore = storeFactory(ThumbnailStore)
