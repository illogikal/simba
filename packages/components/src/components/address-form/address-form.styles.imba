# AddressForm's own layout. There is no Spectrum CSS for an address form — it is an arrangement of
# text fields rather than a Spectrum component — so everything here is local, and it is deliberately
# little: the fields are Spectrum's and bring their own look.

global css .spectrum-AddressForm-host
	display: block

global css .spectrum-AddressForm
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)

# A row is the fields a country writes on one line. They share the width, and the narrow ones —
# a postal code is never as wide as a street — are given less of it by their own content.
global css .spectrum-AddressForm-row
	display: flex
	flex-wrap: wrap
	gap: var(--spectrum-spacing-200)
	align-items: start

global css .spectrum-AddressForm-row > *
	flex: 1 1 12ch
	min-inline-size: 0

# Below this the rows stack: two fields side by side in 320px is worse than two lines.
global css @media(max-width: 480px)
	.spectrum-AddressForm-row
		flex-direction: column
		gap: var(--spectrum-spacing-200)
