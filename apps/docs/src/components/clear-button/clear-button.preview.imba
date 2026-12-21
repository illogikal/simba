import { ClearButton, ClearButtonStore } from 'simba/clear-button'

# Renders a ClearButton for the docs from the playground's values (see clear-button.docs.ts),
# carried into the tag by one ClearButtonStore.
#
# `overBackground` and `staticWhite` are drawn for a colour or a picture underneath, so the
# demo puts one there: on the page's own background they would be a white cross on white.
export tag ClearButtonPreview
	prop values = {}
	prop styleText = ''

	store = ClearButtonStore.create!

	get needsBackdrop
		store.treatment != 'standard'

	def render
		store.update(values)
		<self.docs-ClearButtonDemo .docs-ClearButtonDemo--backdrop=needsBackdrop>
			<ClearButton store=store style=styleText>
