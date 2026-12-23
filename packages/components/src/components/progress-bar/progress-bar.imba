# All of the ProgressBar's styles: Spectrum's progress bar CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './progress-bar.styles'
import { ProgressBarStore } from './progress-bar.store'
import { connectStore } from '../../lib/store-tag'

export * from './progress-bar.store'

# Spectrum progress bar: how far through a job something is. Its own data lives in a
# ProgressBarStore (progress-bar.store.imba).
#
#   <ProgressBar label='Uploading' value=40>
#   <ProgressBar label='Uploading' value=3 max=8 valueLabel='3 of 8 files'>
#   <ProgressBar label='Preparing'>                      # no value yet: the sliding bar
#   <ProgressBar store=myStore size='L' sideLabel>
#
# A progress bar is not a meter: it says how far through a job is, not how full something is.
# Both are drawn with this CSS, which is why a Meter's classes also say ProgressBar.
export tag ProgressBar
	<self.spectrum-ProgressBar.spectrum-ProgressBar-host
		.{store.sizeClass}
		.spectrum-ProgressBar--indeterminate=store.isIndeterminate
		.spectrum-ProgressBar--sideLabel=store.sideLabel
		.spectrum-ProgressBar--staticWhite=store.staticWhite
		role='progressbar'
		ariaValueNow=store.ariaValueNow
		ariaValueMin=String(store.min)
		ariaValueMax=String(store.max)
		ariaValueText=store.ariaValueText
		ariaLabel=(store.label or null)
		style=store.ownColorStyle
	>
		if store.label
			<div.spectrum-ProgressBar-label ariaHidden='true'>
				<slot> store.label
		if store.showValue and !store.isIndeterminate
			<div.spectrum-ProgressBar-percentage ariaHidden='true'> store.shownValue
		<div.spectrum-ProgressBar-track>
			# An indeterminate bar's fill is slid across the track by Spectrum's own animation,
			# so it is left to size itself; a bar with a value is filled to that value.
			if store.isIndeterminate
				<div.spectrum-ProgressBar-fill>
			else
				<div.spectrum-ProgressBar-fill [inline-size: {store.fillWidth}]>

connectStore(ProgressBar, ProgressBarStore)
