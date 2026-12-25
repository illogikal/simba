import { OpacityCheckerboard, OpacityCheckerboardStore } from 'simba/opacity-checkerboard'
import { t } from '../../i18n/index'

# Renders an OpacityCheckerboard for the docs from the playground's values (see
# opacity-checkerboard.docs.ts), carried into the tag by one OpacityCheckerboardStore, with a
# cut-out picture over it so the pattern shows through the transparent part.
export tag OpacityCheckerboardPreview
	prop values = {}
	prop styleText = ''

	store = OpacityCheckerboardStore.create!

	def render
		store.update(values)
		<self.docs-OpacityCheckerboardDemo>
			<OpacityCheckerboard store=store style=styleText>
				<img.docs-OpacityCheckerboardDemo-image src='/images/cutout.svg' alt=t("components.opacity-checkerboard.demo.leaf")>

global css .docs-OpacityCheckerboardDemo
	inline-size: 160px
	block-size: 160px

global css .docs-OpacityCheckerboardDemo-image
	display: block
	inline-size: 100%
	block-size: 100%
