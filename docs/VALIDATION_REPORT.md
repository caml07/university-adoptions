# Chapter 14 Project 2 — HTML and CSS Validation Report

**Course:** COP3851 Web Development II · Signature Assignment  
**Project:** University Textbook Portal  
**Validation date:** November 25, 2026  
**Scope:** React interface, rendered HTML and native CSS; Node/Express and MongoDB integration.

## 1. Validation process documentation (R1)

The W3C Nu HTML Checker (https://validator.w3.org/nu/) and W3C CSS Validator (https://jigsaw.w3.org/css-validator/) were used through their official HTTP submission interfaces. The CSS profile was CSS level 3, warning level 2. The source HTML and the actual browser-rendered DOM were submitted separately because static markup validation does not execute React. The exported DOM includes the document type and the real result of application interactions. No artificial errors were inserted.

The baseline was captured before editing. After reviewing the messages, corrections were implemented and the app rebuilt. The same representative states were resubmitted; error and empty states were also checked in the final version. Raw JSON responses, exact submitted HTML/CSS files and browser screenshots of saved official validator HTML responses are in [evidence/validation](../evidence/validation/).

| HTML input | Baseline errors / warnings | Final errors / warnings |
|---|---:|---:|
| Source HTML | 0 / 0 | 0 / 0 |
| Initial view | 0 / 1 | 0 / 0 |
| All 24 adoptions | 0 / 1 | 0 / 0 |
| Adoption 14 | 0 / 1 | 0 / 0 |
| University 100724 (6 records) | 0 / 1 | 0 / 0 |
| Missing adoption (404) | Not captured | 0 / 0 |
| Empty university results | Not captured | 0 / 0 |

| CSS iteration | Errors | Warnings |
|---|---:|---:|
| Baseline | 0 | 33 |
| Intermediate (clip-path) | 1 | 22 |
| Final | 0 | 22 |

**Figure 1.** Initial Nu HTML Checker result, university view.  
![Initial HTML validation](../evidence/validation/html-before.png)

**Figure 2.** Final Nu HTML Checker result, university view.  
![Final HTML validation](../evidence/validation/html-after.png)

**Figure 3.** Initial W3C CSS Validator result.  
![Initial CSS validation](../evidence/validation/css-before.png)

**Figure 4.** Final W3C CSS Validator result.  
![Final CSS validation](../evidence/validation/css-after.png)

Screenshots are of genuine official response documents saved locally and opened in the browser; they are not screenshots of a live remote URL.

## 2. Error identification and analysis (R2)

- **HTML semantics:** Nu reported “Section lacks heading” in the rendered workspace section in all four baseline states. Its heading belonged to a nested aside, and the workspace itself served only as a layout wrapper. Source HTML alone did not reveal this issue.
- **CSS color pairing (9 warnings):** seven background declarations relied on inherited foreground color and two foreground declarations relied on inherited background. The validator could not confirm readable combinations within the same rule. These were warnings, not measured contrast failures.
- **CSS deprecated property (1 warning):** the visually hidden content used the deprecated `clip` property.
- **CSS redefinition (23 warnings):** one unnecessary margin override for a field label and 22 responsive declarations/shorthand expansions. The latter are expected consequences of applying different layout values in a media query, not invalid syntax. They were retained to preserve the responsive layout.
- **Intermediate error:** the attempted `clip-path` replacement was rejected by the selected CSS3 validator profile. This does not establish that modern browsers lack support; the replacement was revised for the assignment's validation profile.

The complete message-by-message CSS inventory, including original line numbers, is available in [ISSUES.md](ISSUES.md) and the unmodified JSON responses. HTML warning evidence is in the four baseline DOM responses.

## 3. Corrections and fix implementation (R3)

**HTML workspace semantics** — `src/main.jsx`

Before:

```jsx
<section className="workspace" aria-labelledby="explore-title">
  {/* Existing controls and results */}
</section>
```

After:

```jsx
<div className="workspace">
  {/* Existing controls and results */}
</div>
```

The nested search and results headings remain intact. The div represents layout only. Revalidation: zero messages in every final state.

**Explicit color pairing** — `src/styles.css`

Before:

```css
.controls { padding: 26px; background: var(--tea); }
.error { color: #763b32; }
```

After:

```css
.controls { padding: 26px; background: var(--tea); color: var(--ink); }
.error { color: #763b32; background: var(--white); }
```

Equivalent foreground/background declarations were made for the intro, hover button, results, HTTP status, empty-state icon, table headers and API note. All nine color warnings disappeared.

**Deprecated clipping** — visually hidden table caption and unfocused skip link

Before: `clip: rect(0, 0, 0, 0);`  
Intermediate: `clip-path: inset(50%);` (validator error)  
After: `opacity: 0;`, together with the existing 1px dimensions, absolute positioning, overflow hidden and whitespace control. The focused skip link is excluded from the hiding selector and remains visible. This avoids deprecated clipping and passes the selected CSS profile. The first keyboard Tab focused the visible skip link; activating it navigated to #main.

**Redundant label rule**

Before, the shared legend/label rule set `margin-bottom: 12px` and the field label overrode it with `margin-bottom: 0`. After, the margin belongs only to the legend. This eliminated the unnecessary redefinition.

**Responsive warnings retained intentionally:** the mobile breakpoint changes shell width, spacing, grid columns and catalog-stamp display. These conditional overrides are legitimate CSS; removing them solely to silence warnings would undermine responsive behavior. The final result is valid (zero errors), with all 22 remaining warnings identified as redefinition. No warnings were suppressed in the request.

The full stylesheet snapshots and actual code diff are retained in the evidence folder.

## 4. Importance of validation (R4)

- **Browser compatibility:** well-formed markup reduces reliance on browser error recovery. Recognized CSS properties and correct syntax improve predictable rendering, though validator profiles do not cover every modern browser feature.
- **Accessibility:** semantic headings, labeled controls, meaningful table captions and keyboard navigation help users navigate the interface. Validation catches some structural issues but does not replace accessibility testing or screen-reader testing.
- **Performance:** avoiding redundant declarations and unnecessary libraries can reduce stylesheet size and maintenance overhead. Validation itself does not prove faster loading; no performance improvement is claimed without a benchmark.
- **Maintainability:** clear semantic structure, explicit color pairs and purposeful breakpoint overrides make future changes easier to reason about and prevent accidental dependence on inheritance.
- **Standards compliance:** W3C validation provides reproducible evidence that markup and CSS conform to the checked rules. It is valuable for a university-facing catalog that must display reliable information across different devices.

## 5. Professional documentation and final verification (R5)

The final build succeeded. All seven Node HTTP integration tests passed against the real MongoDB instance. Browser testing returned 24 records for the complete list, one for AdoptionID 14 and six for UniversityID 100724; the error and empty states were also exercised. At a 390px viewport, the document scroll width was 375px, so there was no page-level horizontal overflow; the results table is contained in its own scroll region. All rendered inputs had associated labels. Keyboard testing confirmed a visible first-focus skip link and its target. See [accessibility checks](../evidence/validation/accessibility-checks.json), [API regression output](../evidence/validation/api-regression.txt), and Figures 5–6. This is targeted verification, not a claim of full WCAG conformance or screen-reader certification.

**Figure 5.** Keyboard focus on the skip link.  
![Keyboard focus](../evidence/validation/keyboard-focus.png)

**Figure 6.** Final mobile university search.  
![Mobile verification](../evidence/validation/mobile-after.png)

The source dataset is synthetic because the original `adoptions.json` was not supplied; see [DATASET.md](DATASET.md). The MongoDB database and collection are named `adoptions` in accordance with the textual instruction. The original import command names `project3`; this discrepancy is documented in the plan. See [README](../README.md) for reproducible setup and [RUBRIC](RUBRIC.md) for the original grading criteria. The teacher determines the grade; this report documents actual results rather than a predicted score.
