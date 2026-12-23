# All of the Meter's styles: Spectrum's meter and progress bar CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './meter.styles'
import { MeterStore } from './meter.store'
import { connectStore } from '../../lib/store-tag'

export * from './meter.store'

# Spectrum meter: a bar showing how much of something is left or used up — storage, a quota, a
# battery — in a color that says whether that is fine or not. Its own data lives in a
# MeterStore (meter.store.imba).
#
#   <Meter label='Storage' value=72>
#   <Meter label='Storage' value=92 variant='notice' valueLabel='18.4 of 20 GB'>
#   <Meter label='Seats used' value=20 max=20 variant='negative' size='S'>
#   <Meter store=myStore>
#
# A meter is not a progress bar: it says how full something is, not how far through a job is.
# Spectrum draws it with the progress bar's own CSS and a layer of color over it, which is why
# the classes below say ProgressBar.
export tag Meter
	<self.spectrum-Meter.spectrum-ProgressBar
		.{store.sizeClass}
		.{store.meterSizeClass}
		.{store.variantClass}
		.spectrum-ProgressBar--sideLabel=store.sideLabel
		.spectrum-Meter--fullWidth=store.fullWidth
		.spectrum-ProgressBar--staticWhite=store.staticWhite
		role='meter progressbar'
		ariaValueNow=String(store.boundedValue)
		ariaValueMin=String(store.min)
		ariaValueMax=String(store.max)
		style=store.ownColorStyle
		ariaValueText=(store.showValue ? store.shownValue : null)
		ariaLabel=(store.label or null)
	>
		if store.label
			<div.spectrum-ProgressBar-label ariaHidden='true'>
				<slot> store.label
		if store.showValue
			<div.spectrum-ProgressBar-percentage ariaHidden='true'> store.shownValue
		<div.spectrum-ProgressBar-track>
			<div.spectrum-ProgressBar-fill [inline-size: {store.fillWidth}]>

connectStore(Meter, MeterStore)
