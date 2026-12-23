import { ColorFieldGroup, ColorFieldGroupStore } from 'simba/color-field-group'
import { changedValues } from '../../docs/preview-values'

# Renders a ColorFieldGroup for the docs from the playground's values (see
# color-field-group.docs.ts), carried into the tag by one ColorFieldGroupStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`). Writing
# every value on every render would put the playground's `colors` back a frame after a row was
# added, removed or moved, and none of those would ever be seen.
export tag ColorFieldGroupPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ColorFieldGroupStore.create!

	#applied = {}

	# Every way the group changes — a color typed, a row added or taken away, an order moved —
	# arrives as one event carrying the whole list, so one handler is enough.
	def listChanged e
		return unless change
		const colors = e.detail and e.detail.colors
		return if colors == null
		#applied = { ...#applied, colors: colors }
		change('colors', colors)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<ColorFieldGroup store=store style=styleText @change=listChanged>
