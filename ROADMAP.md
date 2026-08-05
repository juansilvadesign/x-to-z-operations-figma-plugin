# Roadmap

The release plan for turning the initial no-build prototype into a trustworthy
personal Figma/FigJam plugin for exact integer multiply/divide chains.

**North-star outcome:** a user enters `X` and `Z`, receives the exact concise
operation chain defined by the `x-to-z-operations` contract, and can copy or
insert that same result into Figma/FigJam without rounding, UI lockups, false
success, or unexpected document changes.

This file owns strategy, release boundaries, capacity, and cut lines. The
execution-ready checklist lives in [`TASKS.md`](TASKS.md). The current product
surface is documented in [`README.md`](README.md).

_Last reviewed: 2026-08-05_

---

## Fixed frame

No deadline or engineering budget was supplied. The inferred responsive frame is
fixed as follows:

| Constraint | Commitment |
| --- | --- |
| Planning start | **2026-08-05** |
| Deadline | **2026-08-26** — three calendar weeks |
| Capacity | **10 maintainer-days** |
| Team assumption | One maintainer with Figma desktop/browser and FigJam access |
| Committed scope | 9 days across A–B |
| Protected reserve | 1 day for Figma/FigJam runtime or font/clipboard differences |
| Fixed variables | Deadline, capacity, exact arithmetic, source-skill output compatibility, offline runtime, and explicit insert-only mutation |
| Flexible variable | Scope below each milestone's protected cut line |

If the frame cannot buy every planned improvement, ship fewer complete benefits.
Do not trade arithmetic correctness, bounded execution, document safety, or
Figma/FigJam proof for styling or speculative workflow expansion.

## Product guardrails

- Use exact rational/`BigInt` arithmetic. Never calculate the ratio or displayed
  intermediates with floating-point rounding.
- Preserve the source `x-to-z-operations` v1.0.0 contract: integer multipliers and
  divisors, positive divisor, sign on the first multiplier, documented zero rules,
  preferred split factors, and concise Markdown output shape.
- Accept integers, decimal dots/commas, fractions, and negative values only within
  explicit safe input/output limits. A pasted value must not freeze the plugin.
- Keep calculation deterministic and local. No network, analytics, telemetry,
  account, storage/history, remote font, or external service.
- Copy and Insert operate on the exact currently validated result. Neither may use
  stale output after an invalid edit.
- Insert only on an explicit user action, creating a new editable text node. Never
  rewrite, delete, detach, resize, or otherwise mutate existing selection/content.
- Validate every UI-to-main-thread message and bound inserted/notified text. Treat
  the UI and Figma main thread as separate trust boundaries.
- Support both declared editors only after runtime proof in Figma and FigJam.
- Keep the runtime dependency-free and the install surface small. Development-only
  verification may add a test command, but ordinary use must not require a server
  or network.
- Store/community publication, monetization, and a general arithmetic engine stay
  outside this frame.

## Audited baseline

Audited on **2026-08-05** at clean commit `172d80d`.

| Area | Current evidence | Remaining risk |
| --- | --- | --- |
| Repository | MIT-licensed initial implementation: `manifest.json`, `code.js`, `ui.html`, README | No release/version record, tests, CI, changelog, or operating contract |
| Manifest | Declares Figma + FigJam, dynamic-page access, and `allowedDomains: ["none"]` | Import/runtime behavior and manifest compatibility are not recorded in either editor |
| Calculation | Inline exact fraction parsing, gcd reduction, ratio construction, formatting, and split-factor logic | 300+ lines of shipped UI logic have no deterministic regression suite |
| Contract smoke | A Node VM smoke run reproduced `24 → 540`, decimal-comma, fraction/sign, and zero examples | Ad hoc execution is not committed evidence and does not cover boundaries/property invariants |
| Inputs | Integers, dot/comma decimals, fractions, signs, and zero paths are implemented | Input length, decimal scale, numerator/denominator size, and output size are unbounded |
| Output | Preview matches the source skill's Markdown structure for sampled cases | Conformance is not pinned to a fixture matrix; normalized input display behavior is undocumented |
| Copy | Clipboard API with `execCommand` fallback | Fallback return value is ignored and “Copied” is reported even if copying failed |
| Insert | Main thread loads Inter, creates one text node, selects it, and zooms to it | Messages/output are unvalidated; font/API failures are not returned to the UI; FigJam is unproven |
| Document safety | Current code appends one new text node and does not edit selection | No mocked-Figma test proves no mutation on invalid/unknown/error messages |
| Inserted form | The full Markdown response, including headings/backticks/fences, is inserted | It is not explicitly decided/tested whether canvas insertion should be Markdown or a plain chain |
| UI | Compact fixed-size form, live preview, three actions, and basic error state | Hard-coded light colors ignore `themeColors`; Enter/focus/error announcements/zoom are unverified |
| Theme/output styling | Inserted text uses fixed dark fill, Inter Regular, 18/28 sizing, and viewport-relative placement | Dark canvases, missing font, long output, page/editor differences, and placement are untested |
| Build/runtime | No runtime dependencies, remote calls, or build step; source syntax and manifest parse under Node 22.22.3 | Inline logic is hard to test without a deliberate exact-source harness or generated parity check |
| Documentation | README explains install, inputs, architecture, and syntax/manifest checks | It presents capabilities without Figma/FigJam evidence and its nested Usage code fences render ambiguously |

The core hypothesis is not yet proven as a release: the implementation exists,
but there is no recorded calculation matrix or successful Copy/Insert run in
either declared editor. Milestone A is therefore the verified MVP, not polish.

## Release sequence

`▶ next` · `⬜ later`

| Milestone | Benefit delivered | Capacity | State | Evidence / exit |
| --- | --- | ---: | --- | --- |
| **A — Verified exact-operation MVP** | A bounded valid input produces the source-contract answer and the user can preview, copy, or insert it safely in Figma and FigJam | 7 days | ▶ | Deterministic conformance/invariant suite plus recorded two-editor runtime matrix passes |
| **B — Accessible, reproducible daily-use release** | The small plugin installs predictably, respects Figma themes/input methods, communicates errors clearly, and can be updated/rolled back | 2 days | ⬜ | Clean-package, theme/keyboard/zoom/accessibility, docs/version, and rollback checks pass |
| **Reserve** | Absorb one editor/runtime surprise without expanding scope | 1 day | protected | Released only at a retrospective with the reason recorded |

Only A is implementation-ready. B remains coarse until A proves that the exact
logic and cross-thread insertion contract work in both editors.

## A — Verified exact-operation MVP ▶

**Capacity ceiling:** 7 maintainer-days.

**Value shipped:** the plugin fulfills its complete current promise: exact parsing
and operation-chain generation, a trustworthy preview/copy action, and one safe
editable text insertion in Figma or FigJam.

**Riskiest assumption retired:** the source skill's concise Markdown contract is
useful and stable as a small canvas tool, and the same no-build implementation can
be proven across arithmetic edge cases and both Figma execution contexts.

### Protected scope

1. Freeze the calculation/output contract from `x-to-z-operations` v1.0.0 into
   human-readable fixtures: parsing, exact reduction, signs, zero, finite/repeating
   rational formatting, clean chain, preferred factor splits, and omission rules.
2. Set explicit safe bounds for input length/digits/scale and generated output.
   Reject over-limit work before expensive `BigInt`, exponent, gcd, or node/font
   operations.
3. Test the exact shipped logic—not a handwritten parallel calculator—through a
   deterministic Node harness or a generated source with a parity check. Preserve
   the dependency-free/no-runtime-build product unless evidence requires change.
4. Add example, boundary, invalid, and property/invariant coverage. Every emitted
   line must evaluate exactly, all operation factors must be integers, and the
   final value must equal normalized `Z`.
5. Make preview state authoritative: invalid edits clear current output and disable
   actions; Copy proves success/failure; Insert sends only the current bounded
   output and receives a success/error acknowledgement.
6. Validate UI/main-thread messages and handle font load, text creation, placement,
   selection, notification, and close failures without false success or partial
   mutation.
7. Decide whether inserted canvas content is the full Markdown response or a plain
   operation chain. Keep Copy/source-skill conformance exact and make any Insert
   transformation explicit, deterministic, and tested.
8. Prove the flow manually in Figma and FigJam: calculate, edit invalid/valid,
   copy, insert, select/locate the new text, repeat, and close. Verify no existing
   node changes on every failure path.
9. Bring baseline keyboard, focus, error announcement, theme contrast, and long-
   value behavior to a usable level required for the MVP; defer visual polish.
10. Reconcile README, manifest claims, source-skill compatibility, test commands,
    limitations, and release evidence.

### Protected cut line

If A reaches seven days, cut visual restyling, animation, selection prefill,
custom insertion formatting, localization, packaging automation, and convenience
shortcuts first. Do **not** cut exact-source tests, input/output bounds, arithmetic
invariants, current-output freshness, copy truthfulness, message validation,
insert error acknowledgement, document non-mutation, or Figma/FigJam proof.

### A acceptance evidence

- One documented offline command parses/checks the manifest and runs the complete
  calculation, UI-state, message, and mocked-Figma suite from a clean checkout.
- Contract fixtures cover integers, decimal dot/comma, fractions (including
  decimal fractions), positive/negative signs, reducible values, finite and
  repeating outputs, preferred splits `45/27/26`, unsplittable multipliers,
  denominator-only ratios, `X=Z`, `Z=0`, `0→0`, and impossible `0→nonzero`.
- Property/invariant tests prove every generated operation uses integer factors,
  divisors are positive, the sign occurs as specified, every intermediate is
  exact, and the final result equals `Z`.
- Empty, malformed, multiple-slash/comma/dot, zero-denominator, Unicode numeral,
  scientific notation, whitespace, and over-limit inputs fail quickly with stable
  messages and no stale Copy/Insert action.
- Copy reports success only when the Clipboard API or verified fallback succeeds;
  failure remains visible and does not claim “Copied.”
- Mocked main-thread tests reject null/unknown/malformed/oversized messages and
  prove errors create no node or selection change.
- Figma and FigJam each import from `manifest.json`, render the UI, calculate the
  same fixtures, copy exact expected text, and insert one editable text node with
  the agreed content/style/placement.
- Missing-font/load/create/append/selection/zoom errors return a bounded UI error
  rather than hanging or reporting insertion success.
- The plugin performs no network request, stores no input/history, and changes no
  existing document node during normal or error paths.
- README, manifest, source comments, `TASKS.md`, this roadmap, and runtime evidence
  agree about supported editors, inputs, output, limits, and verification status.

## B — Accessible, reproducible daily-use release ⬜

**Value shipped:** the verified MVP feels native enough for repeated personal use
and can be installed, updated, and rolled back from a clean checkout without
guessing which files or editor assumptions matter.

Candidate scope is Figma theme variables/light-dark contrast; keyboard submit and
logical tab order; visible focus; screen-reader labels/live errors/status; 200%
zoom and long localized-number layout; deliberate plugin resize behavior; safe
canvas text color/width/placement defaults; deterministic package/file inventory;
version/changelog/release notes; and a concise Figma/FigJam install, update,
verification, and rollback checklist.

The no-build/dependency-free shape remains preferred. Add tooling only when it
directly makes the exact shipped artifact reproducible; do not scaffold a framework
around a three-file runtime.

**Assumption retired:** a small amount of accessibility and release discipline is
enough for daily use; the plugin does not need a component framework, service, or
community-store operation.

## Definition of done for every release

A milestone is shipped only when:

- Its end-to-end user benefit works in every editor it claims to support from a
  clean import; code inspection or Node-only success is insufficient.
- The exact shipped calculator passes contract fixtures and arithmetic invariants;
  no floating-point arithmetic decides a result.
- Over-limit or invalid input fails before expensive work, clears stale output,
  and cannot be copied or inserted.
- Copy/Insert success is acknowledged by the subsystem that completed it. Errors
  remain truthful and actionable.
- No unknown/malformed message, calculation error, font failure, or API failure
  mutates existing document content or leaves a partial inserted node.
- Runtime network access remains disabled and no inputs/results/history/analytics
  are persisted or transmitted.
- Keyboard, focus, contrast, zoom, and screen-reader behavior are checked in
  proportion to the release's UI changes.
- README, source-skill contract reference, manifest, tests, `TASKS.md`, this
  roadmap, version/changelog, and evidence agree.
- The release commit/version and Figma/FigJam evidence are recorded. Completion
  requires proof, not intent.

## Retrospective and re-plan cadence

Run a checkpoint after each release, or after **four maintainer-days** without a
release, whichever comes first.

At each checkpoint:

1. Review wrong chains, precision/format drift, rejected valid inputs, slow/frozen
   inputs, stale output, copy/insert false success, font/editor/API failures,
   accidental document mutation, accessibility friction, and capacity spent.
2. Decide whether the release's risky assumption was supported, contradicted, or
   remains untested.
3. Re-cut remaining scope inside the fixed 2026-08-26 deadline and ten-day
   capacity. Detail only the next milestone.
4. Update milestone state, remaining capacity, evidence, review date, and cut line
   in both roadmap files.

Any incorrect chain, floating-point-derived result, input-triggered UI freeze,
false Copy/Insert success, or unintended existing-node mutation interrupts polish
work immediately. Correct and regression-test that path before continuing.

## Explicitly parked

- Addition/subtraction, powers/roots, arbitrary operation sets, symbolic algebra,
  shortest-program search, optimization weights, or a general calculator.
- Custom factor preferences beyond the source skill, prime-factor visualizations,
  explanatory derivations, formulas, or verbose teaching output.
- Batch/table generation, history, favorites, presets, saved inputs, cloud sync,
  collaboration, or multi-user state.
- Inferring X/Z automatically from selected text/layers, mutating selected values,
  applying scale transforms, or generating non-text canvas objects without a new
  user-validated product decision.
- Remote APIs, analytics, telemetry, accounts, databases, external fonts/assets,
  or any network permission.
- React/Vue/Svelte or a generalized plugin scaffold solely for this small runtime.
- Figma Community publication, monetization, paid tiers, support SLA, or public
  distribution operations.
- Localization beyond accepting decimal comma until actual demand defines language
  and number-format requirements.
