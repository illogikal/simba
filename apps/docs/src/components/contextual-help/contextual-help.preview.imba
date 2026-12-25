import { ContextualHelp, ContextualHelpStore } from 'simba/contextual-help'
import { t } from '../../i18n/index'

# Renders a ContextualHelp for the docs from the playground's values (see contextual-help.docs.ts),
# carried into the tag by one ContextualHelpStore, beside a heading — where it usually sits.
export tag ContextualHelpPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ContextualHelpStore.create!

	def opened e
		change('open', !!e.detail) if change

	def render
		store.update(values)
		<self.docs-ContextualHelpDemo>
			<span.docs-ContextualHelpDemo-label> t("components.contextual-help.demo.label")
			<ContextualHelp store=store style=styleText @open=opened>

global css .docs-ContextualHelpDemo
	display: inline-flex
	align-items: center
	gap: 4px
	font-size: var(--spectrum-font-size-200)


global css .docs-ContextualHelpDemo-label
	font-weight: var(--spectrum-bold-font-weight)
