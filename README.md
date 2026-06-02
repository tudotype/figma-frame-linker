# Frame Linker

A lightweight Figma plugin that generates shareable links for selected frames and top-level nodes. Perfect for referencing specific components and layouts in design systems and collaborative workflows.

## The Problem

When collaborating on designs across AI tools (Claude, ChatGPT, etc.) or with teams, you need to reference specific frames or components. Figma's native sharing is powerful but verbose—copying a frame link manually means navigating multiple menu layers or manually constructing URLs.

Frame Linker solves this with a single click: **select any frame or top-level node and get a ready-to-share link instantly.**

## Features

- 🔗 **One-click link generation** — select frames and get shareable links in seconds
- 📋 **Multiple export formats** — copy as plain text, Markdown, YAML, or TSV
- 🔑 **Auto file key detection** — works with Figma's published file keys
- 💾 **File key persistence** — save your file key for quick future use
- ✨ **Clean, minimal UI** — no clutter, just productivity

## Installation

### From Figma Community (Coming Soon)
Once published to the Figma Community, you can install directly from Figma's plugin browser.

### For Local Development
1. Clone this repository
2. In Figma, go to `Plugins` → `Development` → `Import plugin from manifest...`
3. Select the `manifest.json` file in this repo
4. Done! The plugin is now available in your `Plugins` menu

## Usage

1. **Select a frame or node** in your Figma canvas
2. **Open Frame Linker** from `Plugins` → `Frame Linker`
3. **Copy the generated link** — available in plain text, Markdown, YAML, or TSV format
4. **Paste and share** wherever you need to reference the frame

### File Key Setup
If the plugin doesn't automatically detect your Figma file key:
1. Copy your file key from the browser URL: `figma.com/design/**[FILE_KEY]**/...`
2. Paste it into the "File key" field in the plugin
3. The link will be saved for future use

## Attribution

Built at Automattic while leading the WordPress.com Brand Refresh 2026. Frame Linker emerged from the need to seamlessly reference design components in AI-assisted workflows.

## Files

- `code.js` — Plugin logic and message handling
- `ui.html` — Plugin UI and styling
- `manifest.json` — Figma plugin configuration
- `icon.png` — High-resolution plugin icon (256×256)
- `icon-ui.png` — UI icon for the plugin panel

## License

CC0 1.0 Universal (Public Domain) — use this plugin and code freely.

## Support

For issues, feature requests, or contributions, open an issue or pull request on this repository.

---

**Made with ❤️ for designers and collaborative teams.**
