# X to Z Operations

A small Figma plugin that calculates exact integer operation chains for turning a source value `X`
into a target value `Z`.

It is built from the `x-to-z-operations` skill and keeps the final answer intentionally concise:

```text
24 * 45 = 1080
1080 / 2 = 540
```

## What It Does

- Accepts integers, decimals, decimal commas, and fractions.
- Uses exact rational arithmetic instead of floating-point rounding.
- Produces the cleanest integer multiply/divide chain.
- Adds a second chain with smaller multiplications when useful.
- Copies the result to the clipboard.
- Inserts the generated output into the Figma or FigJam canvas as text.
- Runs without network access.
- Requires no build step.

## Quick Start

1. Open Figma.
2. Go to `Plugins` -> `Development` -> `Import plugin from manifest...`.
3. Select:

```text
knowledge/projects/x-to-z-operations-figma-plugin/manifest.json
```

4. Run `X to Z Operations` from the development plugins menu.

## Usage

Enter a starting value in `X` and a target value in `Z`.

Example:

```text
X = 24
Z = 540
```

Output:

```text
For `X = 24` and `Z = 540`:

Cleanest integer operation chain:

```text
24 * 45 = 1080
1080 / 2 = 540
```

Or split into smaller multiplications:

```text
24 * 5 = 120
120 * 9 = 1080
1080 / 2 = 540
```
```

## Supported Inputs

| Input style | Example |
|---|---|
| Integer | `24` |
| Decimal with dot | `1.5` |
| Decimal with comma | `1,5` |
| Fraction | `3/2` |
| Negative values | `-24` |

## Actions

| Button | Action |
|---|---|
| `Copy` | Copies the generated Markdown output. |
| `Insert` | Creates a text layer in the current Figma or FigJam canvas. |
| `Close` | Closes the plugin. |

## Project Structure

```text
x-to-z-operations-figma-plugin/
├── README.md
├── manifest.json
├── code.js
└── ui.html
```

## Architecture

This plugin follows the standard Figma plugin split:

| File | Role |
|---|---|
| `manifest.json` | Figma plugin metadata and entry points. |
| `code.js` | Main thread. Talks to Figma, creates text nodes, sends notifications. |
| `ui.html` | UI thread. Handles inputs, exact math, output formatting, copy action. |

The UI sends messages to the main thread with `parent.postMessage`. The main thread listens with
`figma.ui.onmessage` and inserts the generated output into the canvas when requested.

## Calculation Model

The plugin converts `X` and `Z` into reduced fractions, calculates the reduced ratio `Z / X`,
then formats that ratio as integer multiplication and division steps.

For `X = 24` and `Z = 540`:

```text
540 / 24 = 45 / 2
```

So the chain is:

```text
24 * 45 = 1080
1080 / 2 = 540
```

## Design Notes

- No external dependencies.
- No remote network calls.
- Uses Figma's default `Inter` font for inserted text.
- Keeps the plugin UI compact enough for repeated use.
- Keeps output aligned with the source skill's concise response contract.

## Local Verification

Check JavaScript syntax:

```bash
node --check knowledge/projects/x-to-z-operations-figma-plugin/code.js
```

Validate the manifest:

```bash
node -e "const fs=require('fs'); JSON.parse(fs.readFileSync('knowledge/projects/x-to-z-operations-figma-plugin/manifest.json','utf8')); console.log('manifest ok')"
```
