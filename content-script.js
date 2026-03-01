;(() => {
	function isHomepage() {
		// Only treat root-style storefront URLs as homepages.
		// This excludes product/detail pages like /dp/... and /gp/product/...
		const path = window.location.pathname.replace(/\/+$/, '') || '/'

		return path === '/' || /^\/ref=[^/]+$/.test(path)
	}

	function findSearchInput() {
		return (
			document.querySelector('#twotabsearchtextbox') ||
			document.querySelector('input[name="field-keywords"]') ||
			document.querySelector('input[type="search"]')
		)
	}

	function blurSearchOnEscape(event) {
		if (event.key !== 'Escape') return

		const input = findSearchInput()
		if (!input || document.activeElement !== input) return

		input.blur()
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
		document.addEventListener('keydown', blurSearchOnEscape)

		// Try immediately and then a few times (header can be injected late)
		tryFocus()
		for (let i = 0; i < 10; i++) {
			await new Promise((r) => setTimeout(r, 250))
			tryFocus()
		}
	}

	run()
})()
