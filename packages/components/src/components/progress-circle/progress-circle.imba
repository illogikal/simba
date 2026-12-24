# All of the ProgressCircle's styles: Spectrum's progress circle CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './progress-circle.styles'
import { ProgressCircleStore } from './progress-circle.store'
import { connectStore } from '../../lib/store-tag'

export * from './progress-circle.store'

# Spectrum progress circle. Its data lives in a ProgressCircleStore (progress-circle.store.imba):
# <ProgressCircle size='S' indeterminate> or <ProgressCircle store=uploadProgress>.
# color='current' draws it in the surrounding text color (white on a photo, inside a button);
# staticWhite draws Spectrum's white over a dark background, whatever the theme.
export tag ProgressCircle
	<self.spectrum-ProgressCircle
		.spectrum-ProgressCircle--{store.sizeClass}
		.spectrum-ProgressCircle--indeterminate=store.isIndeterminate
		.spectrum-ProgressCircle--current=(store.color == 'current')
		.spectrum-ProgressCircle--staticWhite=store.staticWhite
		role='progressbar'
		ariaLabel=(store.label or null)
		ariaValueMin=(store.isIndeterminate ? null : '0')
		ariaValueMax=(store.isIndeterminate ? null : '100')
		ariaValueNow=(store.isIndeterminate ? null : String(store.clamped))
		style=store.ownColorStyle
	>
		<div.spectrum-ProgressCircle-track>
		<div.spectrum-ProgressCircle-fills>
			<div.spectrum-ProgressCircle-fillMask1>
				<div.spectrum-ProgressCircle-fillSubMask1 style=store.mask1Style>
					<div.spectrum-ProgressCircle-fill>
			<div.spectrum-ProgressCircle-fillMask2>
				<div.spectrum-ProgressCircle-fillSubMask2 style=store.mask2Style>
					<div.spectrum-ProgressCircle-fill>

connectStore(ProgressCircle, ProgressCircleStore)
