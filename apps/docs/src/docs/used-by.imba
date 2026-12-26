import { componentsUsing } from './component-usage'
import { t } from '../i18n/index'
import { Accordion, AccordionItem } from 'simba/accordion'

# The components a variable reaches, as small labels. Nothing is drawn when nothing reads it,
# so the lists stay quiet: most of Spectrum's 2600 variables touch no component simba ships.
#
# `collapsible` puts them behind a heading that says how many there are, shut to start: a
# common color is read by thirty components or more, and four of those lists one under another
# pushed everything below them off the screen. It is simba's own Accordion, one item, which
# keeps its open state itself; `headingLevel` is where that heading sits in the page's outline.
export tag UsedBy
	prop name = ''
	prop compact = no
	prop collapsible = no
	prop headingLevel = 3

	def render
		const ids = componentsUsing(name)
		<self.docs-UsedBy
			hidden=(ids.length == 0)
			.docs-UsedBy--compact=(compact and !collapsible)
			.docs-UsedBy--collapsible=collapsible
		>
			if collapsible
				<Accordion size='S' density='compact'>
					<AccordionItem label=t("usedBy.count", { count: ids.length }) headingLevel=headingLevel>
						<div.docs-UsedBy-chips>
							for id in ids
								<span.docs-UsedBy-chip key=id> id
			else
				<span.docs-UsedBy-label> compact ? '' : t("usedBy.label")
				for id in ids
					<span.docs-UsedBy-chip key=id> id
