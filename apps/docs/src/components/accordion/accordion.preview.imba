import { Accordion, AccordionItem, AccordionStore } from 'simba/accordion'
import { t } from '../../i18n/index'

# Renders an Accordion for the docs from the playground's values (see accordion.docs.ts),
# carried into the tag by one AccordionStore.
#
# An accordion has no content of its own: the sections are its children. These three stand in
# for an app's, with the first open so both states can be seen at once.
#
# They are headings of level 2 rather than the tag's own default of 3, because on this page
# the demo sits directly under the component's title: a 3 there would skip a level.
export tag AccordionPreview
	prop values = {}
	prop styleText = ''

	store = AccordionStore.create!

	get sections
		[
			{ label: t("components.accordion.demo.shippingLabel"), body: t("components.accordion.demo.shipping") }
			{ label: t("components.accordion.demo.returnsLabel"), body: t("components.accordion.demo.returns") }
			{ label: t("components.accordion.demo.warrantyLabel"), body: t("components.accordion.demo.warranty") }
		]

	def render
		store.update(values)
		<self.docs-AccordionDemo>
			<Accordion store=store style=styleText>
				for section, index in sections
					<AccordionItem key=index label=section.label headingLevel=2 expanded=(index == 0) disabled=store.disabled>
						section.body
