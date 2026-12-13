# Link Marker

A Persian, right-to-left UTM link builder. Label campaign URLs for existing analytics tools. Link Marker does not collect analytics itself.

## Run

Open `index.html` in a browser for local use. A static HTTP server or GitHub Pages can also serve the project. Clipboard access depends on the browser and context; manual copy is always possible.

Choose **پر کردن با مثال** to try a fictional example on `example.com`. The tool preserves the URL fragment and existing parameter values. For any non-empty UTM field, it replaces that key's previous value(s); blank optional fields leave existing keys untouched. Query encoding may be normalized, so don't use signed URLs whose signature depends on the exact bytes.

## Privacy and scope

- Standalone static files; no backend, packages, cloud APIs, accounts or analytics.
- The app does not fetch submitted URLs, open destinations, or persist entered values. Output is plain text and copying requires a user action.
- Only HTTP(S) destinations are accepted. Embedded credentials are rejected. A valid URL is not necessarily a trustworthy URL.
- Never paste passwords, tokens, customer identifiers, or confidential URLs into campaign links. A hosting provider may separately record normal page-load logs.

## Test

Run `node --test tests/utm.test.cjs` (Node.js 18+). No dependency installation is needed.

## Publish a demo

Upload the extracted files to a new repository. Keep `index.html` at the repository root. On GitHub, enable Pages from the root of the main branch if you want to publish a demo.
