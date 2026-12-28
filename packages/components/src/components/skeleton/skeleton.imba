# All of the Skeleton's styles. Spectrum has no skeleton component, so every rule is simba's
# own, in the file's "Local styles" section, from Spectrum's tokens.
import './skeleton.styles'
import { SkeletonStore } from './skeleton.store'
import { connectStore } from '../../lib/store-tag'

export * from './skeleton.store'

# Grey shapes where content will be, while it loads: the page keeps its shape and nothing jumps
# when the rows arrive, where a lone spinner leaves an empty panel. Its own data lives in a
# SkeletonStore (skeleton.store.imba).
#
#   <Skeleton>                                       # three lines
#   <Skeleton variant='table' count=8 label='Users'> # rows of a table
#   <Skeleton variant='cards' count=3>               # cards side by side
#   <Skeleton animated=no>                           # still shapes
#
# A screen reader hears "Loading…" (or `label`) once, as a status, and not the shapes. The
# shapes pulse unless the reader asked their system for less motion. For a wait with nothing to
# stand in for — a button saving, a whole page — the Loading spinner fits better.
export tag Skeleton
	<self.spectrum-Skeleton.{store.variantClass}
		.spectrum-Skeleton--animated=store.animated
		role='status'
		aria-busy='true'
	>
		<span.spectrum-Skeleton-label> store.label
		if store.variant == 'table'
			for at in store.indexes
				<div.spectrum-Skeleton-row aria-hidden='true'>
					<span.spectrum-Skeleton-bar.spectrum-Skeleton-bar--short>
					<span.spectrum-Skeleton-bar.spectrum-Skeleton-bar--grow [inline-size:{store.widthOf(at)}]>
					<span.spectrum-Skeleton-bar.spectrum-Skeleton-bar--narrow>
		elif store.variant == 'cards'
			<div.spectrum-Skeleton-cards aria-hidden='true'>
				for at in store.indexes
					<div.spectrum-Skeleton-card>
						<span.spectrum-Skeleton-bar.spectrum-Skeleton-bar--title>
						<span.spectrum-Skeleton-bar [inline-size:{store.widthOf(at)}]>
						<span.spectrum-Skeleton-bar [inline-size:60%]>
		else
			for at in store.indexes
				<span.spectrum-Skeleton-bar aria-hidden='true' [inline-size:{store.widthOf(at)}]>

connectStore(Skeleton, SkeletonStore)
