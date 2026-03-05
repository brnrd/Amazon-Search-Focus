;(() => {
	const STORAGE_KEY = 'enabled'
	const DEFAULT_ENABLED = true

	async function getEnabled() {
		const result = await browser.storage.local.get(STORAGE_KEY)
		const value = result[STORAGE_KEY]
		return typeof value === 'boolean' ? value : DEFAULT_ENABLED
	}

	async function setEnabled(enabled) {
		await browser.storage.local.set({ [STORAGE_KEY]: enabled })
	}

	async function updateActionState(enabled) {
		const title = `Amazon Search Focus: ${enabled ? 'On' : 'Off'} (open popup to change)`
		const badgeText = enabled ? 'ON' : 'OFF'
		const badgeColor = enabled ? '#136f2d' : '#5c5c5c'

		await browser.action.setTitle({ title })
		await browser.action.setBadgeText({ text: badgeText })
		await browser.action.setBadgeBackgroundColor({ color: badgeColor })
	}

	async function initializeEnabledState() {
		const result = await browser.storage.local.get(STORAGE_KEY)
		if (typeof result[STORAGE_KEY] !== 'boolean') {
			await setEnabled(DEFAULT_ENABLED)
		}
	}

	async function syncActionState() {
		const enabled = await getEnabled()
		await updateActionState(enabled)
	}

	browser.runtime.onInstalled.addListener(() => {
		void (async () => {
			await initializeEnabledState()
			await syncActionState()
		})()
	})

	browser.runtime.onStartup.addListener(() => {
		void syncActionState()
	})

	browser.storage.onChanged.addListener((changes, areaName) => {
		if (areaName !== 'local' || !changes[STORAGE_KEY]) return
		const nextValue = changes[STORAGE_KEY].newValue
		if (typeof nextValue !== 'boolean') return
		void updateActionState(nextValue)
	})

	void (async () => {
		await initializeEnabledState()
		await syncActionState()
	})()
})()
