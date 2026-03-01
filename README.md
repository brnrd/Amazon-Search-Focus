# Amazon Search Focus (Firefox extension)

A tiny Firefox extension that automatically focuses the search input when you land on an Amazon homepage.

No UI, no settings, no tracking. It simply puts the cursor in the search box so you can start typing immediately.

---

## Features

- Automatically focuses the Amazon search field on the homepage
- Works across all Amazon domains (amazon.fr, amazon.co.uk, amazon.de, etc.)
- Does not interfere once you start interacting with the page
- Very small and lightweight

---

## Behaviour

The extension only attempts to focus the search input when:

- you are on the Amazon homepage (/)
- the search input is present in the page

It retries briefly after page load, because Amazon often injects the header late.

It will not steal focus if another input already has focus.

---

## Installation (temporary, for development)

1. Open Firefox
2. Go to:

about:debugging#/runtime/this-firefox

3. Click Load Temporary Add-on…
4. Select the manifest.json file in this project

Open an Amazon homepage (for example https://www.amazon.co.uk/) and the search field will be focused automatically.

---

## Supported websites

- https://www.amazon.com/
- https://www.amazon.co.uk/
- https://www.amazon.de/
- https://www.amazon.fr/
- https://www.amazon.it/
- https://www.amazon.es/
- https://www.amazon.nl/
- https://www.amazon.se/
- https://www.amazon.pl/
- https://www.amazon.com.be/
- https://www.amazon.com.tr/
- https://www.amazon.ca/
- https://www.amazon.com.mx/
- https://www.amazon.com.br/
- https://www.amazon.com.au/
- https://www.amazon.co.jp/
- https://www.amazon.in/

---

## Supported browser

- Firefox (Manifest V3)

---

## Folder structure

amazon-search-focus/
├─ manifest.json
└─ content-script.js

---

## License

No licence.
