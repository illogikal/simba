# The Flag's own rules: there is no Spectrum CSS for it, so they are all in the file's "Local
# styles" section.
import './flag.styles'
import { FlagStore } from './flag.store'
import { connectStore } from '../../lib/store-tag'
import { loadIcon } from '../icon/icon-loader'

export * from './flag.store'

# A country's flag, at its own shape and in its own colors, with the country's name for a
# screen reader.
#
#   <Flag country='jp'>                    # heard as "Japan" (or the page's language's word)
#   <Flag country='br' size='L'>
#   <Flag country='gb' square>             # the 1:1 version
#   <Flag country='fr' decorative> "France"
#
# The drawings are lipis's flag-icons (MIT), through the `flags` and `flags-square` packs: call
# `registerIconSets()` from simba/icon-sets once, as for any other set. An <Icon
# name='flags:jp'> works too, letterboxed in an icon's square.
export tag Flag
	#data = null
	#loaded = ''

	def load name
		#loaded = name
		const data = await loadIcon(name)
		return unless #loaded == name # asked for another meanwhile
		#data = data
		imba.commit!

	get lang
		self.closest('[lang]')..getAttribute('lang') or globalThis.document..documentElement..lang or 'en'

	def render
		const name = store.iconName
		load(name) if name != #loaded
		const said = store.decorative ? null : store.nameIn(lang)
		<self.spectrum-Flag.{store.sizeClass}
			.spectrum-Flag--square=store.square
			role=(said ? 'img' : null)
			ariaLabel=said
			ariaHidden=(said ? null : 'true')
		>
			if #data
				<svg viewBox=#data.viewBox focusable='false' aria-hidden='true' innerHTML=#data.body>

connectStore(Flag, FlagStore)
