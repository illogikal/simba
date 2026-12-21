import { Clickout, ClickoutStore } from 'simba/clickout'
import { t } from '../../i18n/index'

# Renders a Clickout for the docs from the playground's values (see clickout.docs.ts),
# carried into the tag by one ClickoutStore.
#
# There is nothing to look at: the tag is behaviour. So the demo is a panel that says where
# the last press landed, which is the whole of what the tag reports.
export tag ClickoutPreview
	prop values = {}
	prop styleText = ''

	store = ClickoutStore.create!

	# what the last press was, as the tag reported it. It is cleared when the tag stops
	# watching, so a result from before does not read as one it just made: the press that
	# switched it off is itself a press outside, and would otherwise be the last thing shown.
	last = ''

	def pressedInside
		last = 'inside'
		imba.commit!

	def pressedOutside
		last = 'outside'
		imba.commit!

	def render
		const watching = values.enabled != false
		last = '' unless watching
		store.update(values)
		<self.docs-ClickoutDemo>
			<Clickout store=store @inside=pressedInside @outside=pressedOutside>
				<div.docs-ClickoutDemo-panel style=styleText> t("components.clickout.demo.panel")
			<span.docs-ClickoutDemo-last>
				if !store.enabled
					t("components.clickout.demo.off")
				elif last
					t("components.clickout.demo.{last}")
				else
					t("components.clickout.demo.waiting")
