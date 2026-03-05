;(() => {
	const STORAGE_KEY = 'enabled'
	const DEFAULT_ENABLED = true
	let isEnabled = DEFAULT_ENABLED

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

	function blurSearchIfFocused() {
		const input = findSearchInput()
		if (!input || document.activeElement !== input) return
		input.blur()
	}

	function blurSearchOnEscape(event) {
		if (event.key !== 'Escape') return

		blurSearchIfFocused()
	}

	function tryFocus() {
		if (!isEnabled) return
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

	async function loadEnabledState() {
		try {
			const result = await browser.storage.local.get(STORAGE_KEY)
			const value = result[STORAGE_KEY]
			return typeof value === 'boolean' ? value : DEFAULT_ENABLED
		} catch {
			return DEFAULT_ENABLED
		}
	}

	async function run() {
		isEnabled = await loadEnabledState()
		document.addEventListener('keydown', blurSearchOnEscape)

		browser.storage.onChanged.addListener((changes, areaName) => {
			if (areaName !== 'local' || !changes[STORAGE_KEY]) return
			const nextValue = changes[STORAGE_KEY].newValue
			if (typeof nextValue !== 'boolean') return

			isEnabled = nextValue
			if (!isEnabled) {
				blurSearchIfFocused()
				return
			}

			tryFocus()
		})

		if (!isEnabled) return

		// Try immediately and then a few times (header can be injected late)
		tryFocus()
		for (let i = 0; i < 10; i++) {
			await new Promise((r) => setTimeout(r, 250))
			tryFocus()
		}
	}

	run()
})()
