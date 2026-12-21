import { typeLabel } from './spec'
import { formatValue } from './codegen'
import { t } from '../i18n/index'

# The "API" tab: props, slots and events from the doc spec.
export tag ApiTable
	prop spec

	<self.docs-ApiTable>
		<h2.docs-H3> t("api.props")
		<table.docs-Table>
			<thead> <tr>
				<th> t("api.name")
				<th> t("api.type")
				<th> t("api.default")
				<th> t("api.description")
			<tbody>
				for own key, p of spec.props
					<tr>
						<td> <code> key
						<td> <code> typeLabel(p)
						<td> <code> formatValue(p.default)
						<td> p.description
		if spec.slots and spec.slots.length
			<h2.docs-H3> t("api.slots")
			<table.docs-Table>
				<thead> <tr>
					<th> t("api.name")
					<th> t("api.description")
				<tbody>
					for s in spec.slots
						<tr>
							<td> <code> s.name
							<td> s.description
		if spec.events and spec.events.length
			<h2.docs-H3> t("api.events")
			<table.docs-Table>
				<thead> <tr>
					<th> t("api.name")
					<th> t("api.description")
				<tbody>
					for ev in spec.events
						<tr>
							<td> <code> "@{ev.name}"
							<td> ev.description
		if spec.spectrum
			<p.docs-Help>
				t("api.styles")
				<code> spec.spectrum.package
				" · "
				<a href=spec.spectrum.docs target='_blank' rel='noopener noreferrer'> t("api.spectrumDocs")
