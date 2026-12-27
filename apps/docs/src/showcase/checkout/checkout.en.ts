// The words the checkout Showcase template shows. Beside the template rather than in
// locales/en.ts; assembled into `showcase.checkout` by tools/docs-registry.ts.
export default {
	title: "Checkout",
	steps: {
		cart: "Basket",
		shipping: "Delivery",
		payment: "Payment",
		review: "Review",
	},
	back: "Back",
	continue: "Continue",
	products: {
		vinyl: {
			name: "Moonlit Serenade, on vinyl",
			detail: "Luna Melody · 180 g pressing",
		},
		headphones: {
			name: "Studio headphones",
			detail: "Closed-back · cable included",
		},
		poster: {
			name: "Tour poster",
			detail: "A2 · signed by the band",
		},
	},
	cart: {
		title: "Your basket",
		quantity: "Quantity",
		remove: "Remove from the basket",
		empty: "Your basket is empty",
		emptyHint: "Whatever you add will wait for you here.",
	},
	shipping: {
		title: "Where should it go?",
		address: "Delivery address",
		delivery: "Delivery",
		standard: "Standard, 3–5 working days",
		express: "Express, next working day",
	},
	payment: {
		title: "How would you like to pay?",
		with: "Pay with",
		iban: "Bank transfer (IBAN)",
		card: "Card",
		holder: "Account holder",
		ibanLabel: "IBAN",
		ibanPlaceholder: "DE89 3704 0044 0532 0130 00",
		ibanHelp: "Checked as you type; spaces are optional.",
		ibanErrors: {
			empty: "Enter your IBAN.",
			country: "An IBAN starts with a country code this form doesn't know.",
			length: "That's not the right length for an IBAN from this country.",
			shape: "Part of this IBAN isn't in the shape its country uses.",
			checksum: "The check digits don't match: one of the characters is probably mistyped.",
		},
		cardTitle: "Card details come next",
		cardText: "You'll enter them on your bank's own page after placing the order.",
	},
	review: {
		title: "Check your order",
		shipTo: "Delivering to",
		delivery: "Delivery",
		payment: "Payment",
		place: "Place order · %{total}",
		placed: "Ordered",
	},
	summary: {
		title: "Order summary",
		items: {
			one: "%{count} item",
			other: "%{count} items",
		},
		shipping: "Delivery",
		free: "Free",
		tax: "Tax",
		total: "Total",
		freeShipping: "Free delivery",
		toGo: "%{amount} to go",
		freeShippingDone: "Your delivery is free.",
	},
	done: {
		title: "Thank you for your order",
		text: "Order %{number} is confirmed. We'll email you when it ships.",
		again: "Start again",
	},
};
