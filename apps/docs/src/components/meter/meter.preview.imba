import { Meter, MeterStore } from 'simba/meter'

# Renders a Meter for the docs from the playground's values (see meter.docs.ts),
# carried into the tag by one MeterStore.
export tag MeterPreview
	prop values = {}
	prop styleText = ''

	store = MeterStore.create!

	def render
		store.update(values)
		<self>
			<Meter store=store style=styleText>
