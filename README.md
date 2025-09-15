# Chromium Browser Sleep Extension

A lightweight Chromium/Vivaldi extension that automatically hibernates inactive tabs to save memory and improve performance.

- **Inactivity threshold**: 15 minutes
- **Check interval**: every 5 minutes
- **Skips**: active and pinned tabs
- **Scope**: current window only

> Note: The internal extension name in the code is "Vivaldi Tab Hibernation"; it works in Chromium-based browsers that support tab discarding.

## Features

- Automatically hibernates (discards) tabs that have been inactive for 15 minutes
- Ignores pinned tabs and the currently active tab
- Runs efficiently in the background with an interval timer

## How it works

The background script tracks the last access time for tabs using tab activation and completion events. Every 5 minutes it:

1. Queries non-active, non-discarded tabs in the current window
2. Compares their last access time to the 15-minute threshold
3. Calls `chrome.tabs.discard(tabId)` to hibernate eligible tabs

This frees memory; when you re-select a hibernated tab it reloads to resume where you left off.

## Installation (Load Unpacked)

1. Clone the repository:

```bash
git clone https://github.com/AJxerxes/Chromium-Browser-Sleep-Extension.git
```

2. Open your Chromium-based browser and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the cloned folder `Chromium-Browser-Sleep-Extension`

## Compatibility

- Manifest Version: 2
- Tested target: Vivaldi / Chromium-based browsers with support for tab discarding (`chrome.tabs.discard`)
- Permissions used: `tabs`, `storage`
  - The code currently uses `tabs`; `storage` is declared for possible future settings

## Configuration

- Inactivity timeout is fixed at 15 minutes
- Check interval is fixed at 5 minutes

There is no options UI yet.

## Development

Project structure:

- `manifest.json` — MV2 manifest, background script registration, icons
- `background.js` — logic for tracking tab activity and discarding inactive tabs
- `icon48.png`, `icon128.png` — extension icons

To modify behavior (e.g., timeouts), edit the constants at the top of `background.js`:

```js
const HIBERNATE_TIMEOUT = 15 * 60 * 1000; // 15 minutes
const CHECK_INTERVAL = 5 * 60 * 1000; // 5 minutes
```

Reload the extension from `chrome://extensions/` after making changes.

## Limitations

- Only evaluates tabs in the current window (`currentWindow: true`)
- Requires the browser to support `chrome.tabs.discard`
- Pinned tabs are never hibernated

## Troubleshooting

- If tabs are not being hibernated:
  - Ensure the browser supports tab discarding
  - Confirm the tab has been inactive for at least 15 minutes
  - Check the background console for messages: open `chrome://extensions/` → Details → Inspect views → Background page (or Service worker)

## License

No license file is present in the repository. Unless a license is added, usage is subject to the default GitHub terms (all rights reserved). Contact the repository owner for permissions.

## Acknowledgments

Inspired by the need to keep many tabs open while conserving system resources in Chromium-based browsers.