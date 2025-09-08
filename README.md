# Toolkit Library

The `Toolkit` library is an Angular package that provides reusable components, directives, and pipes to enhance your Angular applications. This library is designed to be modular and easy to integrate into any Angular project.

## Features

- **Clipboard Component**: A reusable component for copying text to the clipboard.
- **Highlight Directive**: A directive to highlight elements on hover.
- **TimeAgo Pipe**: A pipe to display relative time (e.g., "5 minutes ago").

## Installation

Install the library using npm:

```bash
npm install @ramaeon/toolkit
```

## Usage

### Clipboard Component

The `ClipboardComponent` allows you to copy text to the clipboard with a customizable button label.

#### Example:

```html
<ngt-clipboard [text]="'Sample text to copy'" label="Copy Text"></ngt-clipboard>
```

### Highlight Directive

The `HighlightDirective` highlights an element when hovered over. You can specify the highlight color.

#### Example:

```html
<p ngtHighlight="red">Hover me to highlight</p>
```

### TimeAgo Pipe

The `TimeAgoPipe` transforms a date or timestamp into a relative time string (e.g., "5 minutes ago").

#### Example:

```html
<p>Last updated: {{ '2025-09-09T10:00:00Z' | ngtTimeAgo }}</p>
```

## Development

### Building the Library

To build the library, run:

```bash
ng build ng-toolkit
```

The build artifacts will be stored in the `dist/ng-toolkit` directory.

### Running Unit Tests

To execute unit tests, run:

```bash
ng test
```

### Publishing the Library

To publish the library to npm, ensure you have built it first, then run:

```bash
npm publish --access public
```

## License

This library is licensed under the MIT License.
