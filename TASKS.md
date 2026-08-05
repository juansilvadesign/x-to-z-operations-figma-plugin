# Tasks

The living implementation checklist. Strategy, release boundaries, capacity, and
cut lines live in [`ROADMAP.md`](ROADMAP.md).

_Last reviewed: 2026-08-05_

> The initial implementation exists, but no evidence-backed milestone has shipped.
> **A is the only execution-ready milestone.** B remains coarse until A's
> retrospective.

---

## Next — Milestone A: verified exact-operation MVP ▶

**Capacity ceiling:** 7 maintainer-days.

**Exit outcome:** bounded valid `X`/`Z` inputs produce the exact source-contract
answer, Copy is truthful, and Insert creates exactly one agreed editable text node
without changing existing content in both Figma and FigJam.

### 0. Lock the frame and baseline evidence

- [x] Audit clean commit `172d80d` on 2026-08-05.
- [x] Validate `code.js`, the one inline `ui.html` script, and `manifest.json`
      syntax/entry points under Node 22.22.3.
- [x] Run an ad hoc Node VM smoke against the exact inline script: `24→540`,
      decimal comma, fraction/negative, `0→0`, and impossible `0→1` produce the
      expected current behavior.
- [x] Record that no automated tests, package/test command, CI, changelog, version,
      Figma runtime evidence, or FigJam runtime evidence currently exists.
- [ ] Record the implementation branch/start commit and preserve unrelated user
      changes if the tree is not clean.
- [ ] Record the A environment matrix: Figma desktop/browser versions, FigJam,
      operating system, theme, zoom, font availability, Node version, and import
      method.
- [ ] Capture current expected results for a representative contract matrix before
      refactoring, labeling them provisional until checked against the source skill.
- [ ] Create a sanitized release-evidence file/template with commands, versions,
      fixture ids, expected/actual result, inserted-node summary, and editor result.
      It must contain no document/client content.
- [ ] Keep the 2026-08-26 deadline and ten-day capacity fixed; invoke A's protected
      cut line instead of extending either.

### 1. Freeze the exact calculation and output contract

- [ ] Pin/document compatibility with `x-to-z-operations` skill v1.0.0 dated
      2026-05-26. A future skill edit does not silently change the plugin without
      fixtures, versioning, and a deliberate migration.
- [ ] Define accepted lexical forms precisely: surrounding whitespace, optional
      sign, integer, `.5`/`0.5`, decimal comma, and one fraction whose numerator/
      denominator may themselves be accepted decimals.
- [ ] Decide/document rejected forms: scientific notation, thousands separators,
      multiple commas/dots/slashes, Unicode digits/signs/fraction glyphs, mixed
      decimal separators, `NaN`, and infinity.
- [ ] Define canonical display normalization for original integers, decimal comma,
      reducible fractions, terminating fractions, repeating fractions, plus sign,
      negative zero, and whitespace.
- [ ] Preserve the source zero rules: `0→0` says no operations; `0→nonzero` is
      impossible; nonzero→`0` uses an integer zero multiplier.
- [ ] Preserve positive divisors and place a negative sign on the first multiplier
      or split factor only.
- [ ] Preserve clean-chain construction exactly, including the source contract's
      multiplication step when `D != 1`, even when `M = 1`.
- [ ] Preserve preferred split order `10, 9, 8, 5, 4, 3, 2`, special cases
      `45→5×9`, `27→3×9`, `26→2×13`, one negative sign, and omission when no useful
      multi-factor split exists.
- [ ] Freeze the Copy output shape: heading, blank lines, labels, fenced `text`
      blocks, line order, and no derivation/method commentary.
- [ ] Decide the Insert content contract: exact Markdown response or a deterministic
      plain operation-chain projection. Give Copy and Insert separate labels if
      their formats differ.
- [ ] Define stable user errors for missing input, invalid number/fraction, zero
      denominator, impossible zero transformation, over-limit input/output, copy
      failure, insert/font/API failure, and unsupported message.

### 2. Bound arithmetic and output work

- [ ] Choose and document maximum characters per input, significant digits,
      decimal scale, numerator/denominator digits, generated line length, and total
      output length based on measured responsive UI/main-thread behavior.
- [ ] Reject over-limit raw input before regex normalization, `BigInt` conversion,
      exponentiation, gcd, factor splitting, rendering, clipboard, or messaging.
- [ ] Bound decimal exponent/scale before `10n ** scale` and formatting loops before
      repeated powers/padding.
- [ ] Bound numerator/denominator products and normalized result size before
      allocating the complete Markdown output.
- [ ] Ensure gcd/normalization handles zero and signs without ever constructing a
      `0/0` fraction or dividing by a zero gcd.
- [ ] Keep every calculation exact; `Number`, `parseFloat`, `Math` rounding, or
      exponential-number coercion may not influence result arithmetic.
- [ ] Render over-limit errors without echoing an enormous pasted value back into
      the DOM, notification, log, or inserted node.
- [ ] Measure representative maximum valid input calculation/render time and keep
      typing responsive; lower the limits if a paste can visibly stall the UI.
- [ ] Test just-under/at/over every limit plus huge zeros, huge powers of 2/5,
      coprime numerators/denominators, negative extremes, and repeated edits.

### 3. Test the exact shipped logic and invariants

- [ ] Choose a testability approach that exercises the exact `ui.html` calculator:
      a deterministic DOM/VM harness over the shipped inline script, or one
      canonical source that generates the inline artifact with a parity check.
      Do not maintain an independent test-only calculator.
- [ ] Add a documented dependency-free test command, preferably Node's built-in
      runner unless a real requirement justifies more tooling.
- [ ] Add golden output fixtures for README `24→540`, simple multiply/divide,
      decimal dot/comma, `.5`, fractions, decimal fractions, reducible signs,
      terminating/repeating outputs, and large-but-valid exact values.
- [ ] Add split fixtures for `45`, `27`, `26`, preferred composite factors,
      negative composites, prime/unsplittable factors, `M=0`, `M=1`, and a split
      followed by division.
- [ ] Add zero/identity fixtures for `0→0`, `0→nonzero`, nonzero→`0`, `X=Z`, and
      negative/positive zero spellings.
- [ ] Add invalid fixtures for empty/whitespace, lone signs/dots/commas/slashes,
      repeated separators, zero denominator in integer/decimal fraction form,
      letters, exponent syntax, Unicode lookalikes, and over-limit input.
- [ ] Add property/invariant tests over deterministic generated rational pairs:
      parsing reduces exactly; all emitted factors are integers; divisor is
      positive; split product equals `M`; each displayed intermediate is exact;
      the final line equals normalized `Z`.
- [ ] Verify finite-decimal formatting for denominators containing only 2/5 factors
      and reduced `n/d` formatting for every other denominator, including signs
      and leading/trailing zeros.
- [ ] Test UI state transitions valid→invalid→valid: output/error content,
      Copy/Insert enabled state, and `currentOutput` freshness cannot diverge.
- [ ] Add syntax, manifest JSON/entrypoint/editor/network assertions to the same
      root verification command.

### 4. Make Copy truthful and keyboard-safe

- [ ] Copy only the current validated output and capture that value before awaiting
      an asynchronous clipboard operation; a later edit cannot change what the
      success message refers to.
- [ ] Treat `navigator.clipboard.writeText` fulfillment as success and rejection as
      a fallback opportunity, not automatic failure/success.
- [ ] Check the fallback copy operation's boolean/result and surface failure if the
      host blocks it. Never send “Copied” merely because no exception was thrown.
- [ ] Remove the temporary textarea in success/failure paths and restore prior focus
      and selection where practical.
- [ ] Prevent overlapping Copy actions and give one bounded visible success/error
      state without depending only on a transient Figma toast.
- [ ] Test Clipboard success, rejection + fallback success, both failing,
      unsupported API, invalid/stale output, rapid repeated clicks, and edit during
      an in-flight copy with browser/DOM doubles.
- [ ] Verify mouse and keyboard Copy in Figma and FigJam and compare clipboard bytes
      exactly with the golden output.

### 5. Validate the UI/main-thread insert protocol

- [ ] Define a finite message schema/version and allowlist for `insert-output`,
      `notify`, `close`, and main-thread acknowledgements. Reject null, arrays,
      unknown types, inherited fields, wrong value types, and oversized strings.
- [ ] Add a request id to Insert so the UI can match one terminal success/error and
      ignore duplicate/stale acknowledgements.
- [ ] Revalidate output length/type in `code.js`; do not trust UI validation as the
      main thread's only boundary.
- [ ] Disable Insert while pending and show a truthful state. Re-enable on bounded
      success/failure without using a guessed timeout as success.
- [ ] Load the chosen font before creating the node. Catch font/load/API errors and
      send a safe failure acknowledgement to the UI.
- [ ] Construct and configure the text node before appending when the API allows;
      if a later operation fails, remove the newly created partial node safely.
- [ ] Append exactly one new node, select only that node after successful append,
      and call `scrollAndZoomIntoView` only with a valid attached node.
- [ ] Bound inserted characters/width and define content, name, font, size, line
      height, fill, auto-resize, and placement for Figma and FigJam.
- [ ] Ensure unknown/invalid messages, calculation/copy errors, and `notify`/`close`
      paths never create or alter a document node.
- [ ] Return success only after the node is attached/configured and the agreed
      selection/viewport outcome completes or is explicitly classified as a
      non-fatal warning.
- [ ] Add mocked Figma API tests for success and every font/create/configure/append/
      selection/zoom/notify/close failure, asserting node count and existing-node
      state before/after.

### 6. Verify Figma and FigJam end to end

- [ ] Import `manifest.json` from a clean checkout in Figma desktop/browser and
      FigJam; record whether the declared manifest fields and no-network policy are
      accepted.
- [ ] Verify default example, decimal comma, fraction, negative, repeating result,
      split/no-split, `0→0`, impossible zero, malformed, and maximum valid inputs in
      both editors.
- [ ] Compare preview, copied bytes, expected golden output, and inserted characters
      for the same fixture; record any deliberate Copy/Insert format distinction.
- [ ] Insert with no selection and with existing text/frame/component/sticky/
      connector selections; prove existing nodes/properties remain unchanged.
- [ ] Verify the inserted node is editable, selected, visible, and positioned
      predictably at normal/extreme zoom and viewport coordinates.
- [ ] Simulate or induce font-load failure where practical and verify the UI
      receives failure with no partial node.
- [ ] Verify repeated Insert creates one new node per explicit click and never
      reuses/overwrites a previous result.
- [ ] Verify Close, plugin reopen, invalid→valid recovery, and repeated Copy/Insert
      leave no stored input/history or network request.
- [ ] Inspect Figma console/network and the document for raw errors, unexpected
      messages, remote requests, hidden nodes, or partial artifacts.

### 7. Establish MVP accessibility and UI behavior

- [ ] Use an actual form or equivalent keyboard contract so Enter calculates/
      confirms the intended action without closing or inserting accidentally.
- [ ] Give inputs descriptive labels/instructions beyond single-letter context and
      expose accepted formats without cluttering the concise output.
- [ ] Mark errors with an appropriate live/alert relationship and keep the output's
      polite updates from announcing every keystroke excessively.
- [ ] Preserve visible focus for inputs/buttons, logical tab order, Space/Enter
      activation, and focus recovery after Copy/Insert/error.
- [ ] Replace hard-coded light-only UI colors with Figma theme variables or a tested
      light/dark mapping while maintaining readable contrast.
- [ ] Verify 200% zoom, long valid values, large system text where supported, and
      the fixed 440×560 viewport without clipped inputs/actions/errors.
- [ ] Ensure disabled/busy/success/error states are distinguishable without color
      alone and do not change the UI height unpredictably.
- [ ] Choose inserted text fill/placement that remains findable on common Figma and
      FigJam canvases; document unavoidable canvas-background limitations.

### 8. Reconcile documentation and release A

- [ ] Fix README's nested Usage fences so the documented output renders exactly as
      intended.
- [ ] Add an honest status section distinguishing implemented, automated-verified,
      Figma-verified, and FigJam-verified behavior.
- [ ] Document exact accepted/rejected input grammar, safe limits, canonical
      formatting, zero/sign/split rules, Copy versus Insert content, and errors.
- [ ] Document the dependency-free test command, manifest validation, clean import,
      manual editor matrix, and where sanitized evidence lives.
- [ ] Explain the no-network/no-storage/document-mutation boundary and the precise
      node Insert creates.
- [ ] Add a concise `AGENTS.md` or equivalent operating contract only if it prevents
      source-skill drift, duplicate calculator logic, or completion without editor
      proof; do not add process boilerplate for its own sake.
- [ ] Add `CHANGELOG.md` and a version/evidence convention appropriate to a local
      development plugin.
- [ ] Run the complete offline suite from a clean checkout, then the Figma/FigJam
      matrix, and inspect git additions for fixture/output/document data that does
      not belong.
- [ ] Record release commit/version and evidence in [`ROADMAP.md`](ROADMAP.md), mark
      A shipped, and re-plan B inside the remaining capacity.

---

## Later — Milestone B: accessible, reproducible daily-use release ⬜

Do not expand these items until A proves arithmetic and insertion in both editors.

- [ ] Reassess observed theme, keyboard, screen-reader, zoom, long-value, placement,
      and error friction from A; detail only evidenced gaps.
- [ ] Complete light/dark Figma theme integration and contrast checks across every
      interactive/status/output state.
- [ ] Refine keyboard semantics, focus management, announcements, copy/insert
      progress, and reduced-motion behavior where relevant.
- [ ] Make plugin sizing/resizing and long-output scrolling predictable without
      hiding actions or forcing unnecessary canvas zoom.
- [ ] Refine inserted text width/color/placement only from Figma/FigJam evidence;
      preserve editable text and never mutate existing selection.
- [ ] Add a deterministic package/file inventory and verify clean install, update,
      plugin reopen, rollback, and manifest migration in both editors.
- [ ] Align version/changelog, README screenshots/examples where useful, test
      command, editor matrix, license, release evidence, and rollback notes.
- [ ] Confirm the release still has no runtime dependency, network/storage/history,
      framework, or community-store operation.

---

## Existing prototype baseline ✅

- [x] Add a compact Figma/FigJam UI with X/Z fields, live output, error panel,
      Copy, Insert, and Close actions.
- [x] Parse integers, dot/comma decimals, fractions, negative values, and zero using
      exact reduced `BigInt` fractions.
- [x] Calculate reduced `Z/X`, keep the divisor positive, and format integer
      multiply/divide chains without floating-point arithmetic.
- [x] Add preferred smaller-multiplication splits, including `45`, `27`, and `26`.
- [x] Copy the Markdown result through Clipboard API with a legacy fallback.
- [x] Insert the result as an Inter text node, select it, and bring it into view.
- [x] Declare Figma/FigJam, dynamic-page access, and no allowed network domains.
- [x] Document local import, supported inputs, architecture, and basic syntax/
      manifest checks.

---

## Parked — not committed in the current frame

- Addition/subtraction, powers/roots, arbitrary operation sets, symbolic algebra,
  shortest-chain search, or a general calculator.
- Custom factor order, prime-factor visualization, explanations/derivations,
  spreadsheet formulas, or verbose teaching modes beyond the source contract.
- Batch/table generation, presets, favorites, history, storage, sync, accounts,
  collaboration, or analytics.
- Automatic X/Z extraction from selected text/layers, applying scale transforms,
  mutating selected values, or generating shapes/components without a separately
  validated product decision.
- Runtime dependencies, remote APIs/assets/fonts, network permission, backend, or
  cloud processing.
- React/Vue/Svelte or a generalized plugin framework solely for this small plugin.
- Figma Community publication, monetization, paid tiers, support SLA, or public
  distribution operations.
- Localization beyond decimal-comma input until real demand defines supported
  languages and formatting contracts.
