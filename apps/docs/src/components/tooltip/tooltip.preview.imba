import { Tooltip, TooltipStore } from 'simba/tooltip'
import { ActionButton } from 'simba/action-button'
import { changedValues } from '../../docs/preview-values'
import { t } from '../../i18n/index'

# Renders a Tooltip for the docs from the playground's values (see tooltip.docs.ts), carried into
# the tag by one TooltipStore, round an icon-only ActionButton — the button a tooltip is most
# often for. Rest the pointer on it, or tab to it.
export tag TooltipPreview
	prop values = {}
	prop styleText = ''

	store = TooltipStore.create!
	#applied = {}

	def render
		# only what the playground changed, so a tooltip opened by the pointer isn't shut again by
		# the next render (see docs/preview-values.ts)
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-TooltipDemo>
			<Tooltip store=store style=styleText>
				<ActionButton icon='Link' label=t("components.tooltip.demo.button") hideLabel=yes>

# room round the button for the tooltip to sit in, on any side
global css .docs-TooltipDemo
	padding: 48px 96px
