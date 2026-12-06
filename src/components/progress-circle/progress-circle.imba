# All of the ProgressCircle's styles: Spectrum's progress circle CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './progress-circle.styles'
import { ProgressCircleStore, createProgressCircleStore } from './progress-circle.store'
import { connectStore, watchStore, unwatchStore } from '../../lib/store-tag'

export { ProgressCircleStore, createProgressCircleStore, PROGRESS_CIRCLE_SIZES } from './progress-circle.store'

# Spectrum progress circle. Its data lives in a ProgressCircleStore (progress-circle.store.imba):
# <ProgressCircle size='S' indeterminate> or <ProgressCircle store=upload_progress>.
export tag ProgressCircle
	def createStore
		ProgressCircleStore.create!

	def mount
		watchStore(self, do imba.commit!)

	def unmount
		unwatchStore(self)

	<self.isn-ProgressCircle.spectrum-ProgressCircle
		.spectrum-ProgressCircle--{store.size_class}
		.spectrum-ProgressCircle--indeterminate=store.is_indeterminate
		.spectrum-ProgressCircle--staticWhite=store.static_white
		role='progressbar'
		ariaLabel=store.label
		ariaValueMin=(store.is_indeterminate ? null : '0')
		ariaValueMax=(store.is_indeterminate ? null : '100')
		ariaValueNow=(store.is_indeterminate ? null : String(store.clamped))
	>
		<div.spectrum-ProgressCircle-track>
		<div.spectrum-ProgressCircle-fills>
			<div.spectrum-ProgressCircle-fillMask1>
				<div.spectrum-ProgressCircle-fillSubMask1 style=store.mask1_style>
					<div.spectrum-ProgressCircle-fill>
			<div.spectrum-ProgressCircle-fillMask2>
				<div.spectrum-ProgressCircle-fillSubMask2 style=store.mask2_style>
					<div.spectrum-ProgressCircle-fill>

connectStore(ProgressCircle, ProgressCircleStore)
