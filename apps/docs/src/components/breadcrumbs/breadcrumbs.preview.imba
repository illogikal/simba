import { Breadcrumbs, BreadcrumbItem, BreadcrumbsStore } from 'simba/breadcrumbs'
import { t } from '../../i18n/index'

# Renders a Breadcrumbs trail for the docs from the playground's values (see
# breadcrumbs.docs.ts), carried into the tag by one BreadcrumbsStore.
#
# A trail has no content of its own: the crumbs are its children. These four stand in for an
# app's, with the last marked `current` — that is the page you are on, and the one Spectrum
# gives the weight of the end of a trail.
export tag BreadcrumbsPreview
	prop values = {}
	prop styleText = ''

	store = BreadcrumbsStore.create!

	get crumbs
		[
			t("components.breadcrumbs.demo.home")
			t("components.breadcrumbs.demo.reports")
			t("components.breadcrumbs.demo.year")
			t("components.breadcrumbs.demo.quarter")
		]

	def render
		store.update(values)
		const names = crumbs
		<self>
			# a trail that folds needs too little room to show: narrowed for the demo, so the
			# middle crumbs go into the menu
			<Breadcrumbs.docs-BreadcrumbsDemo store=store style=styleText .is-narrow=store.overflow>
				for name, index in names
					<BreadcrumbItem
						key=index
						href=(index < names.length - 1 ? "#crumb-{index}" : '')
						current=(index == names.length - 1)
					> name

global css .docs-BreadcrumbsDemo.is-narrow
	max-inline-size: 220px
