import { PageHeader, PageHeaderStore } from 'simba/page-header'
import { Button } from 'simba/button'
import { t } from '../../i18n/index'

# Renders a PageHeader for the docs from the playground's values, carried into the tag by one
# PageHeaderStore, with a button in its actions so there is something to wrap.
export tag PageHeaderPreview
	prop values = {}
	prop styleText = ''

	store = PageHeaderStore.create!

	def render
		store.update(values)
		<self.docs-PageHeaderDemo>
			<PageHeader store=store style=styleText>
				<Button slot='actions' variant='accent'> t("components.page-header.demo.action")

global css .docs-PageHeaderDemo
	display: block
	inline-size: 100%
	max-inline-size: 560px
