import { DropZone, DropZoneStore } from 'simba/drop-zone'
import { changedValues } from '../../docs/preview-values'

# Renders a DropZone for the docs from the playground's values (see drop-zone.docs.ts),
# carried into the tag by one DropZoneStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), so a
# file really dropped on the zone stays there: writing every value on every render would put
# the playground's values back a frame later and the drop would never be seen.
#
# The zone holds real `File` objects, and a preset is plain data, so the files a preset asks for
# are made here: `demo` says what kind, and these are real files with real bytes in them, which
# is the only way the swatches have anything to show.
export tag DropZonePreview
	prop values = {}
	prop styleText = ''

	store = DropZoneStore.create!

	#applied = {}
	#demo = ''

	# A small square of colour, as an SVG file. Real bytes, so the object URL the zone makes for
	# it draws something.
	def picture name, colour
		const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><rect width='80' height='80' fill='{colour}'/></svg>"
		new File([svg], name, { type: 'image/svg+xml' })

	def paper name, type
		new File([name], name, { type: type })

	get demoFiles
		{
			photo: do [picture('headland.jpg', '#e8833a')]
			photos: do [
				picture('headland.jpg', '#e8833a')
				picture('harbour.jpg', '#2680eb')
				picture('orchard.jpg', '#33ab84')
				picture('moorland.jpg', '#9256d9')
			]
			papers: do [
				paper('report.pdf', 'application/pdf')
				paper('figures.csv', 'text/csv')
				paper('notes.txt', 'text/plain')
			]
			mixed: do [
				picture('headland.jpg', '#e8833a')
				picture('harbour.jpg', '#2680eb')
				paper('report.pdf', 'application/pdf')
				paper('figures.csv', 'text/csv')
				paper('notes.txt', 'text/plain')
				paper('archive.zip', 'application/zip')
			]
		}

	def render
		# `demo` belongs to the preview rather than to the store, so it is taken out before the
		# rest is handed over.
		const { demo, ...rest } = values
		const changed = changedValues(#applied, rest)
		if changed
			#applied = { ...rest }
			store.update(changed)
		# Only when the preset changes, so a file actually dropped on the zone is not swept away
		# by the next render. The files are put in place rather than `took` — that is the action
		# for a real drop, and it clears the "turned away" notice with it, which would wipe out
		# the very thing the refused preset is there to show.
		if demo != #demo
			#demo = demo
			const make = demoFiles[demo]  # 'none' is not in there, so the zone is emptied
			store.set('files', make ? make() : [])
		<self>
			<DropZone store=store style=styleText>
