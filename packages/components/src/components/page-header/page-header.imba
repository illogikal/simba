# The PageHeader's own rules: there is no Spectrum CSS for it, so they are all in the file's
# "Local styles" section.
import './page-header.styles'
import { PageHeaderStore } from './page-header.store'
import { connectStore } from '../../lib/store-tag'
import { Heading } from '../heading/heading'

export * from './page-header.store'

# A page's title, a line on what it is for, and its actions in the same row.
#
#   <PageHeader heading='Inbox' description='Mail for you and your team.'>
#   	<Button slot='actions' variant='accent'> "Compose"
#
# The actions sit at the end of the title's row, and move under it when the row runs out of
# room — the header's room, not the window's, so it works in a pane as well as on a page.
# Whatever else is written inside (breadcrumbs, tabs) comes after, under the whole header.
export tag PageHeader
	<self.spectrum-PageHeader .spectrum-PageHeader--divider=store.divider>
		<div.spectrum-PageHeader-row>
			<div.spectrum-PageHeader-titles>
				<Heading.spectrum-PageHeader-heading text=store.heading level=store.level size=store.size noMargin=yes>
				if store.description
					<p.spectrum-PageHeader-description> store.description
			<div.spectrum-PageHeader-actions>
				<slot name='actions'>
		<slot>

connectStore(PageHeader, PageHeaderStore)
