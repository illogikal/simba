import { Meter, MeterStore } from 'simba/meter'

# Renders a Meter for the docs from the playground's values (see meter.docs.ts),
# carried into the tag by one MeterStore.
export tag MeterPreview
	prop values = {}
	prop styleText = ''

	store = MeterStore.create!

	def render
		store.update(values)
		# `fullWidth` means "as wide as you are given", and the stage centres what it is shown, so
		# on its own a full-width meter is given exactly its own width and looks like any other.
		# The holder is what there is to fill.
		<self>
			if store.fullWidth
				<div.docs-MeterPreview-holder>
					<Meter store=store style=styleText>
			else
				<Meter store=store style=styleText>

	css .docs-MeterPreview-holder
		inline-size: 420px
		max-inline-size: 100%
