# Changelog

All notable changes to Divisor will be documented in this file.

> **NOTE**: The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
> and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
> Major and Minor updates will get entries, patches may not get mentions.


## [3.2.1] - 2026/12/26

### Added

- Footer: a Legal button opens a popup with a License tab (full MIT License text) and a Privacy tab covering Google Analytics cookies, GitHub Pages hosting and the numbers entered in the app

- Cookie consent banner: Google Analytics loads only after the visitor accepts; the choice can be changed from the Privacy tab

### Changed

- LICENSE copyright years extended to 2023-2027

### Fixed

- Footer link list was closed with a mismatched `</div>` tag instead of `</ul>`

## [3.2.0] - 2026/03/28

### Added

- Input log: a read-only monospace textarea below the rounding error line records each conversion as it is typed, showing timestamp, active divisor, field name, and raw input value (e.g. `09:40:00 AM [1/16] mm: 23.5`); newest entries appear at top, capped at 50
- Clear button now resets the log in addition to the input fields
- Internal `console.log` calls removed from `nearest()` (GCD reduction detail, full value breakdown) as the log panel supersedes them

## [3.1.0] - 2026/03/28

### Added

- Divisor selector replaced with a button group (1/64 through 1/4) for faster selection, especially on mobile
- Clear button (full-width, below divisor buttons) to reset all fields
- Rounding error indicator: output boxes highlight with a subtle red border when rounding occurs; a text line below reports the exact error (e.g. `rounding error: +0.060 in`) with color transition
- Divisor switching now dynamically recalculates from the last-edited field instead of clearing inputs

### Changed

- Reset section (label + Clear button) moved above the Select a Divisor section to visually separate the two controls
- Rounding error display moved from inline badges on each output row to a single line below the input group
- Bootstrap inline styles replaced with utility classes throughout (`bg-light`, `border-danger-subtle`, `position-relative`, `invisible`, `justify-content-end`, etc.)
- Grid layout for measurement rows moved from inline styles to CSS class
- Tooltip positioning moved from inline styles to CSS class

### Fixed

- Bootstrap loaded after App.css causing `display: flex` to silently override `display: grid` on measurement rows; import order corrected so Bootstrap loads first
- Duplicate `className` prop on `=` buttons caused the second to overwrite the first, stripping `btn`/`h-100` styles and breaking row height alignment
- Bootstrap's `.input-group > .form-control` sets `width: 1%` for flexbox use; overridden with `width: 100%` so inputs fill their grid cell correctly
- `=` buttons now carry `aria-hidden` when no expression is active, allowing tests (and screen readers) to distinguish visible from invisible buttons
- Mobile: rounding error line centered via `text-center text-md-end` (was right-aligned on all viewport

## [3.0.1] - 2026/03/28

### Fixed

- Mobile layout: output column now uses equal-width split (`minmax(0, 1fr)`) preventing overflow for large values (Req 16)
- Mobile layout: stacked input/output fields have consistent full width, restored border-radius, and centered text
- REQUIREMENTS.csv Req 16 reworded to describe intent without prescribing implementation

## [3.0.0] - 2026/03/23

### Changed

- Build toolchain migrated from Create React App (deprecated) to Vite + Vitest
- Source files renamed to `.jsx` (Vite convention)
- Build output directory changed from `build/` to `dist/`
- All dependencies updated to latest versions (React 19, Vite 8, Vitest 4, Bootstrap 5.3.8)
- `npm start` now uses Vite dev server; `npm test` now uses Vitest

### Removed

- `react-scripts`, `web-vitals`, `reportWebVitals` (CRA-specific)

## [2.0.1] - 2026/03/23

### Fixed

- CHANGELOG.md 2.0.0 entry corrected (removed inaccurate items)
- REQUIREMENTS.csv Req 11 typo fixed; Req 15 updated to reflect decimal-only rounding error display
- CLAUDE.md architecture section corrected (no mathjs dependency); aesthetic principles added

## [2.0.0] - 2026/03/23

### Added

- Calculator: math expressions (`+`, `-`, `*`, `/`, `()`) accepted in any input field; press Enter or click `=` to evaluate (Req 14)
- Error tooltip on `=` button for divide-by-zero and negative results
- Rounding error badge (+decimal) beside inch and feet output; hidden when exact (Req 15)
- Placeholder text with woodworker-relevant examples (18 mm, 3/4 in, 96/12 ft)

### Changed

- Layout: 50/50 input/output split using CSS grid; output column expands to content at narrow widths (`minmax(min-content, 1fr)`)
- Rounding error display simplified to decimal only (e.g. `+0.038`); fraction removed
- Divisor dropdown width aligned to input container
- Label styling unified across "Select a Divisor" and "Enter a value" sections
- Workflow renamed to `test-and-deploy`; read/write permissions enabled for GitHub Pages deploy

## [1.2.0] - 2026/03/23

### Added

- Test framework: 17 tests in `src/App.test.js` mapped to [REQUIREMENTS.csv](REQUIREMENTS.csv) rows (Req 0, 1, 2, 3, 4, 12, 13)
- CI/CD pipeline via GitHub Actions (`.github/workflows/test-and-deploy.yml`): 3-stage test → build → deploy, triggered on push to `main`
- `CLAUDE.md` for AI-assisted development guidance

### Fixed

- ESLint `no-useless-escape` warnings in `src/App.js` (unnecessary `\,` in regex patterns)

## [1.1.0] - 2023/08/26

### Fixed

- Form validation: null and space ignored and leading decimal, comma, or non-numeric values are ignored.  

### Added

- Rounding error in 3rd column
- Google Analytics

## [1.0.1] - 2023/07/29

### Changed

- Trivial margin/padding updates to make more compact on mobile.

### Fixed

- Mobile keyboard actually allows decimal.

## [1.0.0] - 2023/07/29

### Changed

- Enabled divisor selection, default value is $`\frac{1}{16}`$. When divisor is changed, input fields are cleared.

### Added

- Input validation: limited to 4 decimal places, numbers, and decimal symbol. comma is replaced with decimal.
- Mobile keyboard for input form.
- Trivial bootstrap asthetic improvements.

### Fixed

- Fraction reduction algorithm: Using greatest common divisor to simplify fractions.
- Input "1." no longer parsed as "0", had to switch from `<input type="numeric">` to `<input type="text">`

## [0.2.0] - 2023/07/23

### Changed

- Bootstrap input-group-append classes made equal width

### Added

- 3 digit precision applied to unit conversions (input side of application)
- For a a fixed divisor, `8`, the tool dynamically **rounds up** each input field to the nearest $`\frac{1}{8}`$ of an inch.
  - Fractions are reduced if denominator divides evenly into denominator, i.e. no remainder.
  - If rounding to nearest divisor yields a fraction of $`\frac{1}{1}`$, the whole number is incremented by 1 and fraction removed from display.

## [0.1.0] - 2023/07/20

### Changed

- Thanks to https://github.com/facebook/create-react-app/, I was able to focus solely on the react application. This changed the tech stack to pure `Javascript` (`ES6`), with `Bootstrap` + `Fontawesome` on the front-end
  - `npm start` calls [`react-scripts start`](https://github.com/facebook/create-react-app/blob/main/packages/react-scripts/scripts/start.js), which leverages the npm package `webpack-dev-server`. I had a hunch in [e194a79](https://github.com/brio50/divisor/commit/e194a79bc3c39df04ff5f0c92f50a1a0260dfa35) that my initial back-end choice was in conflict with the webpack framework.
- Back to github for hosting, thanks to the package `gh-pages`: https://brio50.github.io/divisor/

### Added

- Selectable input for divisor values (not wired connected yet)
- Dynamic input fields and working unit conversions between `mm`,`in`, and `ft`; Task #1 of [issue #3](https://github.com/brio50/divisor/issues/3) completed.

## [0.0.0] - 2023/07/16

### Added

- Tech stack working locally to serve static "Hello, World!" and dynamic React component.
  - Front-End: `Jinja2` + `Bootstrap` + `Fontawesome`
  - Back-End: `Python3`, `Flask`/`Gunicorn`, `React`, `Webpack`, `Babel`
- See [Issue #2](https://github.com/brio50/divisor/issues/2) for deployment notes for ~~https://divisor.onrender.com/~~
