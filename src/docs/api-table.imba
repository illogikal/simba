import { typeLabel } from './spec'
import { formatValue } from './codegen'

# The "API" tab: props, slots and events from the doc spec.
export tag ApiTable
	prop spec

	<self.isn-ApiTable>
		<h3.isn-H3> "Props"
		<table.isn-Table>
			<thead> <tr>
				<th> "Name"
				<th> "Type"
				<th> "Default"
				<th> "Description"
			<tbody>
				for own key, p of spec.props
					<tr>
						<td> <code> key
						<td> <code> typeLabel(p)
						<td> <code> (p.content ? 'content' : formatValue(p.default))
						<td> p.description
		if spec.slots and spec.slots.length
			<h3.isn-H3> "Slots"
			<table.isn-Table>
				<thead> <tr>
					<th> "Name"
					<th> "Description"
				<tbody>
					for s in spec.slots
						<tr>
							<td> <code> s.name
							<td> s.description
		if spec.events and spec.events.length
			<h3.isn-H3> "Events"
			<table.isn-Table>
				<thead> <tr>
					<th> "Name"
					<th> "Description"
				<tbody>
					for ev in spec.events
						<tr>
							<td> <code> "@{ev.name}"
							<td> ev.description
		if spec.spectrum
			<p.isn-Help>
				"Styles: "
				<code> spec.spectrum.package
				" · "
				<a href=spec.spectrum.docs target='_blank' rel='noopener noreferrer'> "Spectrum CSS docs"
