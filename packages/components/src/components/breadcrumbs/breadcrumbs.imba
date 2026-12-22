# All of the Breadcrumbs' styles: Spectrum's breadcrumb CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './breadcrumbs.styles'
import { BreadcrumbsStore } from './breadcrumbs.store'
import { connectStore } from '../../lib/store-tag'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'

export * from './breadcrumbs.store'

# One crumb of a trail: a link to somewhere above this page, or the page itself.
#
#   <BreadcrumbItem href='/reports'> "Reports"
#   <BreadcrumbItem current> "Q3"            # where you are: no link, and announced as current
#   <BreadcrumbItem disabled> "Archive"      # a step that can't be gone back to
#
# The crumb is the element Spectrum lays out, so the class and the list role are on the tag
# itself rather than on something inside it: Spectrum hides the last separator with
# :last-of-type, which only sees real siblings.
export tag BreadcrumbItem
	prop href = ''
	prop current = no
	prop disabled = no

	# `role` on <self> would be set as a property, which ARIA reflects but no attribute selector
	# or test can see, so the list role is set here instead. It never changes after mount.
	def mount
		self.setAttribute('role', 'listitem')

	get isLink
		href and !current and !disabled

	<self.spectrum-Breadcrumbs-item>
		if isLink
			<a.spectrum-Breadcrumbs-itemLink href=href>
				<slot>
		else
			# the current page is not a link to itself, and neither is a step out of reach
			<span.spectrum-Breadcrumbs-itemLink
				.is-disabled=disabled
				ariaCurrent=(current ? 'page' : null)
				ariaDisabled=(disabled ? 'true' : null)
			>
				<slot>
		# Every crumb draws a separator; Spectrum hides the last one with :last-of-type. Which
		# one it is comes from the trail, as a class on it — a crumb is a child, and a parent
		# cannot hand a slotted child a prop — so the chevron is drawn here and the trail's own
		# rules swap it for a character or take it away.
		<span.spectrum-Breadcrumbs-itemSeparator aria-hidden='true'>
			<svg.spectrum-Breadcrumbs-chevron.spectrum-UIIcon.spectrum-UIIcon-ChevronRight100
				viewBox=uiIconBox('ChevronRight100')
				focusable='false'
				aria-hidden='true'
			>
				for part in uiIcon('ChevronRight100')
					<path d=part.d transform=part.transform
						.spectrum-UIIcon--medium=(part.scale == 'medium')
						.spectrum-UIIcon--large=(part.scale == 'large')
					>
# Spectrum breadcrumbs: the trail of where this page sits. The crumbs are its children:
#
#   <Breadcrumbs>
#       <BreadcrumbItem href='/'> "Home"
#       <BreadcrumbItem href='/reports'> "Reports"
#       <BreadcrumbItem current> "Q3"
#
# It is a <nav> with a name of its own, holding a list of crumbs. The last crumb is the page
# you are on: mark it `current` so it is announced that way, and Spectrum will give it the
# weight it gives the end of a trail.
export tag Breadcrumbs
	<self.spectrum-Breadcrumbs-host>
		<nav ariaLabel=(store.label or null)>
			<div.spectrum-Breadcrumbs.{store.trailClass}.{store.sizeClass}.{store.separatorClass} role='list'>
				<slot>

connectStore(Breadcrumbs, BreadcrumbsStore)
