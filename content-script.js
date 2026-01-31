;(() => {
	function isHomepage() {
		// Amazon homepages are usually "/" with optional query params.
		// Some locales use "/?ref_=..." etc.
		return window.location.pathname === '/'
	}

	function findSearchInput() {
		return (
			document.querySelector('#twotabsearchtextbox') ||
			document.querySelector('input[name="field-keywords"]') ||
			document.querySelector('input[type="search"]')
		)
	}

	function tryFocus() {
		if (!isHomepage()) return

		const input = findSearchInput()
		if (!input) return

		// Don’t steal focus if user is already typing somewhere (rare but polite)
		const active = document.activeElement
		if (active && active !== document.body && active !== document.documentElement) return

		// Some Amazon variants render the header late; focusing a few times helps
		input.focus({ preventScroll: true })
		input.select?.()
	}

	async function run() {
		// Try immediately and then a few times (header can be injected late)
		tryFocus()
		for (let i = 0; i < 10; i++) {
			await new Promise((r) => setTimeout(r, 250))
			tryFocus()
		}
	}

	run()
})()