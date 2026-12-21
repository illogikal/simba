# All of the LogicButton's styles: Spectrum's logic button CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './logic-button.styles'
# a logic button presses like every other button of ours
import '../../lib/press.styles'
import { LogicButtonStore } from './logic-button.store'
import { connectStore } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export * from './logic-button.store'

# Spectrum logic button: the AND or OR between two rules in a query builder — the thing you
# press to say whether both of them have to match or just one. Its own data lives in a
# LogicButtonStore (logic-button.store.imba).
#
#   <LogicButton>                                   # AND, and pressing it says OR
#   <LogicButton operator='or' @change=(do rebuild($1.detail.operator))>
#   <LogicButton readOnly>                          # says how they are joined, no pressing
#   <LogicButton store=myStore>
#
# Emits `change` with `{ operator }` after it has switched, so the query around it can be
# rebuilt. A read-only one is a <span>, not a button: there is nothing to press.
export tag LogicButton
	get shownLabel
		return store.label if store.label
		store.isAnd ? strings.and : strings.or

	def toggle
		return if store.disabled or store.readOnly
		store.toggle!
		emit('change', { operator: store.operator })

	def handleClick
		toggle!

	def render
		<self.spectrum-LogicButton-host>
			if store.readOnly
				<span.spectrum-LogicButton.{store.operatorClass}
					.is-disabled=store.disabled
					.spectrum-LogicButton-host--readOnly
				> shownLabel
			else
				<button.spectrum-LogicButton.spectrum-Pressable.{store.operatorClass}
					.is-disabled=store.disabled
					type='button'
					disabled=store.disabled
					@click=handleClick
				> shownLabel

connectStore(LogicButton, LogicButtonStore)
