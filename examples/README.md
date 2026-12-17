# MD Numbered Sections Examples

This directory contains example implementations of the MD Numbered Sections extension in various programming languages.

## Overview

The MD Numbered Sections extension adds automatic paragraph numbering within section headers. Each section level maintains its own counter, creating hierarchical numbering that persists across sections.

### Supported Languages

- **Python** - Using markdown-it-py, mistletoe, Marko, or commonmark (via paka.cmark)
- **TypeScript/JavaScript** - Using markdown-it, remark, or commonmark.js

## Quick Start

### Python

```python
from markdown_it import MarkdownIt

# Create parser with numbered sections
md = MarkdownIt('numbered-sections', {
    'html': False,
    'breaks': False,
})

# Register the extension
md.use(NumberedSectionsExtension())

# Markdown input
markdown_input = """
# Getting Started

1. Install the package
2. Configure your environment
3. Initialize the application
"""

# Render to HTML
html_output = md.render(markdown_input)
print(html_output)
```

### TypeScript

```typescript
import { MarkdownIt } from 'markdown-it';
import { NumberedSectionsPlugin } from './numbered_sections_example';

// Create parser with numbered sections
const md = new MarkdownIt('numbered-sections', {
  html: false,
  breaks: false,
});

// Register the plugin
md.use(NumberedSectionsPlugin, {
  options: {
    enabled: true,
    startNumber: 1,
    maxDigits: 999,
  },
});

// Markdown input
const markdownInput = `
# Getting Started

1. Install the package
2. Configure your environment
3. Initialize the application
`;

// Render to HTML
const htmlOutput = md.render(markdownInput);
console.log(htmlOutput);
```


## Features

### Basic Numbering

Numbered paragraphs are automatically converted to ordered lists:

```markdown
# Section

1. First paragraph
2. Second paragraph
3. Third paragraph
```

### Nested Sections

Each section level maintains its own numbering:

```markdown
# Chapter 1

1. Introduction

## Section 1.1

1. First subsection paragraph
2. Second subsection paragraph

## Section 1.2

1. Another subsection paragraph
```

### Mixed Content

Regular paragraphs without numbering are preserved:

```markdown
# Features

Regular paragraph without numbering

1. First numbered item
2. Second numbered item

Another regular paragraph
```

## Supported Libraries

### Python

- **markdown-it-py** - Python port of markdown-it
- **mistletoe** - Markdown parser with extensibility
- **Marko** - Markdown processor
- **paka.cmark** - CommonMark implementation

### TypeScript/JavaScript

- **markdown-it** - JavaScript port of markdown-it
- **remark** - Composable markdown processor
- **commonmark.js** - CommonMark implementation

## Implementation Guidelines

### Parser

1. Detect section headers (ATX-style: # through ######)
2. Identify numbered paragraphs (pattern: `\n\d+\.\s`)
3. Create ordered list for numbered paragraphs
4. Preserve regular paragraphs outside ordered lists

### Renderer

1. Render ordered lists with `<ol>` tags
2. Render paragraphs with `<p>` tags
3. Maintain proper nesting levels

### Node Types

1. Define Section node with level and counter
2. Define Paragraph node with optional number
3. Create factory functions for node creation

## Test Cases

See `spec/test-cases.md` for comprehensive test cases covering:

- Basic numbering
- Section hierarchy
- Continuation across sections
- Edge cases
- CommonMark compatibility
- Performance scenarios

## Contributing

1. Fork the repository
2. Create a branch for your implementation
3. Implement the extension for your language
4. Run the test cases
5. Submit a pull request

## License

See LICENSE file in the repository root.

## Support

For issues or questions about the extension, please open an issue in the repository.
