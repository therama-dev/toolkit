# Toolkit (`@ramaeon/toolkit`)

An Angular 20 library workspace providing lightweight standalone components, directives, and pipes (`projects/ng-toolkit`), published as `@ramaeon/toolkit`.

## Features

- **Clipboard Component (`ngt-clipboard`)**: Standalone button component for copying text to the system clipboard.
- **Clipboard History Component (`ngt-clipboard-history`)**: Standalone component backed by `ClipboardHistoryService` that records up to 20 selected copies (`Ctrl+C` / `Cmd+C`) and pastes on click or `Ctrl+V` / `Cmd+V`.
- **Highlight Directive (`[ngtHighlight]`)**: Standalone attribute directive that changes an element's background color on hover (defaults to `yellow`).
- **TimeAgo Pipe (`ngtTimeAgo`)**: Standalone pipe that formats a `Date` or date string into a compact relative time string (e.g., `45s ago`, `5m ago`, `2h ago`, `3d ago`).

## Installation

```bash
npm install @ramaeon/toolkit
```

Requires `@angular/common` and `@angular/core` `^20.2.0`.

## Usage

Import the standalone exports directly in your Angular component's `imports` array:

```ts
import {
  ClipboardComponent,
  ClipboardHistoryComponent,
  HighlightDirective,
  TimeAgoPipe,
} from '@ramaeon/toolkit';
```

### Clipboard Component

```html
<ngt-clipboard [text]="'Sample text to copy'" label="Copy Text"></ngt-clipboard>
```

### Clipboard History Component

```html
<ngt-clipboard-history></ngt-clipboard-history>
```

### Highlight Directive

```html
<p ngtHighlight="lightblue">Hover me to highlight</p>
```

### TimeAgo Pipe

```html
<p>Last updated: {{ '2025-09-09T10:00:00Z' | ngtTimeAgo }}</p>
```

## Development

### Build the Library

```bash
npx ng build ng-toolkit
```

Build artifacts are output to `dist/ng-toolkit`.

### Build the Workspace App

```bash
npm run build
```

### Run Unit Tests

```bash
npm test
```

### Publishing

Tagged releases (`v*`) are published to npm via `.github/workflows/npm-publish.yml`. To publish manually after building:

```bash
cd dist/ng-toolkit
npm publish --access public
```
