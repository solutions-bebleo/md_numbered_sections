# MD Numbered Sections

General specification and documentation for the MD Numbered Sections extension.

This repository contains language-agnostic specifications, design documents, and extensible frameworks for implementing numbered paragraph sections in Markdown.

## Purpose

This repository serves as a shared knowledge base for:
- General specification documents not tied to any specific programming language
- Extension frameworks that can be applied to multiple Markdown implementations
- Best practices for consistent behavior across different language bindings

## License

This project is licensed under the [MIT License](LICENSE).

### CommonMark Attribution

The underlying CommonMark specification is released under CC-BY-SA 4.0. When creating extensions that derive from or reference CommonMark specification text, please ensure:
- Proper attribution to John MacFarlane
- Link to the CC-BY-SA 4.0 license
- Maintain CC-BY-SA 4.0 licensing for any derivative specification content

## Language-Specific Implementations

- **Python**: See [py_md_numbered_sections](../py_md_numbered_sections)
- **TypeScript/JavaScript**: See [ts_md_numbered_sections](../ts_md_numbered_sections)

## Repository Structure

```
.
├── md_numbered_sections/          # General specifications and documentation
├── py_md_numbered_sections/       # Python implementation
└── ts_md_numbered_sections/       # TypeScript/JavaScript implementation
```

## Examples

See the [examples](examples) directory for complete implementation examples in Python and TypeScript.

## Contributing

When contributing extensions or specifications:
1. Follow the existing specification format
2. Ensure compatibility with CommonMark base behavior
3. Include test cases for all new features
4. Document both the specification and implementation approach

## Directory Structure

```
md_numbered_sections/
├── LICENSE              # MIT License
├── README.md            # This file
├── spec/               # General specification documents
│   ├── numbered-sections.md
│   └── test-cases.md
├── framework/          # Language-agnostic implementation framework
│   └── core/
│       ├── parser.ts
│       ├── renderer.ts
│       └── node-types.ts
└── examples/           # Example implementations
    ├── python/
    └── typescript/
```

## Supported Extensions

This framework supports creating extensions for:
- Python (markdown-it-py, mistletoe, Marko)
- TypeScript/JavaScript (commonmark.js, league/commonmark)
- Rust (pulldown-cmark)
- PHP (league/commonmark)
- Java (flexmark-java)

## Getting Started

1. Review the specification documents in `spec/`
2. Study the framework implementation in `framework/`
3. Examine existing examples in `examples/`
4. Create your own extension following the patterns

## License

MIT License - See LICENSE file for details.
