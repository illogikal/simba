# All of the Thumbnail's styles: Spectrum's thumbnail CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section. The checkerboard behind a
# transparent picture is the OpacityCheckerboard's, so its styles come with it.
import './thumbnail.styles'
import '../opacity-checkerboard/opacity-checkerboard.styles'
import { ThumbnailStore } from './thumbnail.store'
import { connectStore } from '../../lib/store-tag'

export * from './thumbnail.store'

# Spectrum thumbnail: a small square preview of an image, a layer or a color. All of its data
# lives in a ThumbnailStore (thumbnail.store.imba):
#
#   <Thumbnail src='/sunset.jpg' alt='Sunset over the bay'>
#   <Thumbnail src='/logo.png' size=300 cover>
#   <Thumbnail src='/layer.png' layer selected>        # a row of a layers panel
#   <Thumbnail src='/mark.svg' background='rebeccapurple'>
#
# A picture with transparency shows Spectrum's checkerboard through it, which is how a reader
# tells "transparent" from "white"; a `background` takes the checkerboard's place. Spectrum
# draws the three forms with different markup, and so does this.
export tag Thumbnail
	def image
		<img.spectrum-Thumbnail-image src=store.src alt=store.alt> if store.src

	<self.spectrum-Thumbnail.{store.sizeClass}
		.spectrum-Thumbnail--cover=store.cover
		.spectrum-Thumbnail-layer=store.layer
		.is-selected=store.selected
		.is-disabled=store.disabled
	>
		if store.layer
			<div.spectrum-OpacityCheckerboard.spectrum-Thumbnail-layer-inner>
				<div.spectrum-Thumbnail-image-wrapper> image!
		elif store.background
			<div.spectrum-Thumbnail-background style=store.backgroundStyle>
			<div.spectrum-Thumbnail-image-wrapper> image!
		else
			<div.spectrum-OpacityCheckerboard.spectrum-Thumbnail-image-wrapper> image!

connectStore(Thumbnail, ThumbnailStore)
