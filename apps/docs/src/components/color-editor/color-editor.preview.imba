import { ColorEditor, ColorEditorStore } from 'simba/color-editor'
import { changedValues } from '../../docs/preview-values'
import { ColorReadout } from '../../docs/color-readout'

# Renders a ColorEditor for the docs from the playground's values (see color-editor.docs.ts),
# carried into the tag by one ColorEditorStore, with the color it holds shown underneath. What
# the editor settles on is handed back, so the Options tab follows the picking.
export tag ColorEditorPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ColorEditorStore.create!

	#applied = {}

	def settled e
		return unless change and e.detail
		#applied = { ...#applied, value: e.detail.color, recentColors: e.detail.recent.join(', ') }
		change('value', e.detail.color)
		change('recentColors', e.detail.recent.join(', ')) if store.recent

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			# the playground writes colour lists with commas; the store keeps recent ones a line each
			changed.recentColors = changed.recentColors.split(',').map(do $1.trim!).filter(Boolean).join('\n') if typeof changed.recentColors == 'string'
			store.update(changed)
		<self.docs-ColorPreview>
			<ColorEditor store=store style=styleText @input=imba.commit! @change=settled>
			<ColorReadout detail=store.detail>
