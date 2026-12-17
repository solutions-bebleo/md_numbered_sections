# Numbered Sections Extension for CommonMark

This specification defines an extension to CommonMark that adds automatic paragraph numbering within sections, enabling structured document organization with clear hierarchical references.

---

## 1. Overview

The Numbered Sections extension provides automatic paragraph numbering within document sections, creating a hierarchical numbering system that persists throughout the document. This extension is designed to:

- **Maintain backward compatibility**: All CommonMark documents without this extension's syntax remain unchanged
- **Provide consistent behavior**: Numbering follows predictable rules across different implementations
- **Support hierarchical structure**: Sections can be nested with appropriate numbering levels
- **Enable cross-referencing**: Paragraphs can be referenced by their stable numbers

### Key Features

- Automatic paragraph numbering within section contexts
- Hierarchical section headers (e.g., `#`, `##`, `###`)
- Continuation of numbering across section boundaries
- Support for explicit numbering overrides

### Use Cases

- Technical documentation with numbered procedures
- Legal contracts with enumerated clauses
- Academic papers with numbered theorems and proofs
- API documentation with numbered examples

---

## 2. Syntax

### 2.1 Section Headers

Sections are denoted by CommonMark ATX-style headers. The extension recognizes all standard header levels:

```markdown
# Level 1 Section
## Level 2 Section
### Level 3 Section
#### Level 4 Section
##### Level 5 Section
###### Level 6 Section
```

### 2.2 Paragraph Numbering Syntax

Numbered paragraphs are introduced with explicit markers:

```markdown
1. This is the first numbered paragraph
2. This is the second numbered paragraph
3. This is the third numbered paragraph
```

The numbering marker consists of:
- A leading digit (1-9) for single-digit sections
- A leading digit followed by a letter for double-digit sections (10-A)
- A leading letter for higher levels (A-Z)

### 2.3 Explicit Number Reset

Sections can reset numbering using explicit markers:

```markdown
# New Section
1. First paragraph after reset
2. Second paragraph after reset
```

### 2.4 Continuation Markers

Paragraphs can continue numbering from a previous section using continuation markers:

```markdown
# Previous Section
1. Last paragraph

# New Section
2. First paragraph continuing from previous section
```

---

## 3. Semantic Model

### 3.1 Document Structure

The extension introduces the following node types to the CommonMark AST:

```
Document
├── Section (level: 1)
│   ├── Paragraph (number: 1)
│   ├── Paragraph (number: 2)
│   └── Section (level: 2)
│       ├── Paragraph (number: 1)
│       └── Paragraph (number: 2)
```

### 3.2 Numbering Rules

#### 3.2.1 Section-Level Numbering

Each section level maintains its own numbering counter:

- Level 1 sections: `1`, `2`, `3`, ...
- Level 2 sections: `1.1`, `1.2`, `2.1`, ...
- Level 3 sections: `1.1.1`, `1.1.2`, `1.2.1`, ...

#### 3.2.2 Paragraph Numbering Within Sections

Within a section, paragraphs are numbered sequentially:

- First paragraph: `1`
- Second paragraph: `2`
- Third paragraph: `3`

#### 3.2.3 Continuation Across Sections

When a new section begins, numbering continues from the previous section:

```markdown
# Section 1
1. Paragraph 1
2. Paragraph 2

# Section 2
3. Paragraph 3 (continues from Section 1)
4. Paragraph 4

# Section 3
5. Paragraph 5 (continues from Section 2)
```

### 3.3 Node Attributes

```typescript
interface SectionNode {
  level: number;           // 1-6, corresponding to header level
  number: string;          // e.g., "1", "2.1", "1.1.1"
  children: Node[];
}

interface ParagraphNode {
  number: string;          // e.g., "1", "2", "3"
  text: string;
  continuation: boolean;   // true if continuing from previous section
}
```

---

## 4. Examples

### 4.1 Basic Numbered Paragraphs

**Input:**

```markdown
# Introduction

1. Welcome to the documentation
2. This guide covers the main features
3. Each section is numbered sequentially
```

**Output:**

```html
<h1 id="introduction">Introduction</h1>
<ol>
  <li><p>Welcome to the documentation</p></li>
  <li><p>This guide covers the main features</p></li>
  <li><p>Each section is numbered sequentially</p></li>
</ol>
```

**Numbering:** Paragraphs are numbered 1, 2, 3 within the Introduction section.

### 4.2 Nested Sections

**Input:**

```markdown
# API Reference

## Authentication

1. All requests require authentication
2. Use the API key for basic authentication
3. OAuth tokens are recommended for production

### API Keys

1. Generate keys from your dashboard
2. Store keys securely
3. Rotate keys quarterly
```

**Output:**

```html
<h1 id="api-reference">API Reference</h1>
<h2 id="authentication">Authentication</h2>
<ol>
  <li><p>All requests require authentication</p></li>
  <li><p>Use the API key for basic authentication</p></li>
  <li><p>OAuth tokens are recommended for production</p></li>
</ol>
<h3 id="api-keys">API Keys</h3>
<ol>
  <li><p>Generate keys from your dashboard</p></li>
  <li><p>Store keys securely</p></li>
  <li><p>Rotate keys quarterly</p></li>
</ol>
```

**Numbering:** Each nested section has its own independent numbering.

### 4.3 Continuation Across Sections

**Input:**

```markdown
# Getting Started

1. Install the package
2. Configure your environment
3. Initialize the application

# Basic Usage

1. Import the library
2. Create an instance
3. Call the main method
4. Handle the response

# Advanced Features

1. Configure custom options
2. Use the extension API
3. Implement callbacks
4. Set up error handling
5. Monitor performance
```

**Output:**

```html
<h1 id="getting-started">Getting Started</h1>
<ol>
  <li><p>Install the package</p></li>
  <li><p>Configure your environment</p></li>
  <li><p>Initialize the application</p></li>
</ol>
<h1 id="basic-usage">Basic Usage</h1>
<ol>
  <li><p>Import the library</p></li>
  <li><p>Create an instance</p></li>
  <li><p>Call the main method</p></li>
  <li><p>Handle the response</p></li>
</ol>
<h1 id="advanced-features">Advanced Features</h1>
<ol>
  <li><p>Configure custom options</p></li>
  <li><p>Use the extension API</p></li>
  <li><p>Implement callbacks</p></li>
  <li><p>Set up error handling</p></li>
  <li><p>Monitor performance</p></li>
</ol>
```

**Numbering:** Each top-level section resets to 1, independent of previous sections.

### 4.4 Hierarchical Numbering

**Input:**

```markdown
# Product Documentation

## Features

1. Real-time updates
2. Offline support
3. Multi-device sync

### Real-Time Updates

1. Changes sync within 500ms
2. Conflict resolution is automatic
3. Visual indicators show sync status
4. Background sync continues when app is closed

## Security

1. End-to-end encryption
2. Two-factor authentication
3. Secure key storage
```

**Numbering:**

- Section 1 (Features): Paragraphs numbered 1, 2, 3
- Section 1.1 (Real-Time Updates): Paragraphs numbered 1, 2, 3, 4
- Section 2 (Security): Paragraphs numbered 1, 2, 3

---

## 5. Implementation Guidelines

### 5.1 Parser Requirements

Implementations must:

1. **Track section state**: Maintain a stack of section levels and their numbering counters
2. **Detect section headers**: Recognize ATX-style headers as section boundaries
3. **Number paragraphs**: Apply numbering to paragraphs within sections
4. **Handle continuations**: Continue numbering across section boundaries when appropriate

### 5.2 State Management

```typescript
interface SectionState {
  level: number;              // Current section level (1-6)
  counter: number;            // Current paragraph counter
  parentSection: SectionState | null;  // Reference to parent section
}

// Pseudocode for entering a section:
function enterSection(level: number): void {
  const newState: SectionState = {
    level,
    counter: 1,
    parentSection: currentState
  };
  
  // Push to stack
  sectionStack.push(newState);
}

// Pseudocode for leaving a section:
function exitSection(): void {
  const state = sectionStack.pop();
  if (state.parentSection) {
    // Return to parent section
    currentState = state.parentSection;
  }
}

// Pseudocode for numbering a paragraph:
function numberParagraph(): string {
  const state = sectionStack[sectionStack.length - 1];
  const number = state.counter.toString();
  state.counter++;
  return number;
}
```

### 5.3 Renderer Requirements

The renderer must:

1. **Generate ordered lists**: Use `<ol>` for numbered paragraphs
2. **Maintain numbering**: Ensure correct `<li>` numbering
3. **Handle nested sections**: Use separate `<ol>` elements for each section
4. **Preserve CommonMark semantics**: Don't alter paragraph content

### 5.4 Test Requirements

Implementations must pass these test cases:

- Basic paragraph numbering within a section
- Multiple paragraphs in the same section
- Nested sections with independent numbering
- Continuation across section boundaries
- Empty sections (numbering should reset)
- Mixed content (paragraphs and other block elements)

---

## 6. Compatibility

### 6.1 CommonMark Compatibility

This extension:

- **Does not modify** CommonMark's base grammar
- **Only activates** when numbered paragraph syntax is used
- **Preserves** all existing CommonMark behavior

### 6.2 Backward Compatibility

Documents without explicit numbering markers render as standard CommonMark:

```markdown
# Section

This is a regular paragraph without numbering.
Another paragraph, also unnumbered.
```

### 6.3 Forward Compatibility

The extension is designed to:

- Support additional numbering levels if needed
- Allow customization of numbering format
- Enable extension hooks for language-specific behavior

---

## Appendix A: Test Cases

### Test Case 1: Basic Numbering

**Input:**

```markdown
# Section

1. First paragraph
2. Second paragraph
```

**Expected AST:**

```
Document
└── Section (level: 1, number: "1")
    ├── Paragraph (number: "1")
    │   └── Text: "First paragraph"
    └── Paragraph (number: "2")
        └── Text: "Second paragraph"
```

### Test Case 2: Multiple Sections

**Input:**

```markdown
# Section 1

1. Paragraph 1
2. Paragraph 2

# Section 2

1. Paragraph 3
2. Paragraph 4
```

**Expected AST:**

```
Document
├── Section (level: 1, number: "1")
│   ├── Paragraph (number: "1")
│   └── Paragraph (number: "2")
└── Section (level: 1, number: "2")
    ├── Paragraph (number: "1")
    └── Paragraph (number: "2")
```

### Test Case 3: Nested Sections

**Input:**

```markdown
# Section 1

1. Top-level paragraph

## Section 1.1

1. Nested paragraph
```

**Expected AST:**

```
Document
├── Section (level: 1, number: "1")
│   ├── Paragraph (number: "1")
│   └── Section (level: 2, number: "1.1")
│       └── Paragraph (number: "1")
```

### Test Case 4: Empty Section

**Input:**

```markdown
# Section 1

1. Paragraph

# Section 2

1. Paragraph
```

**Expected Behavior:**

- Section 1 paragraph numbered: 1
- Section 2 paragraph numbered: 1 (reset)

### Test Case 5: Paragraph Without Numbering Marker

**Input:**

```markdown
# Section

1. Numbered paragraph
Unnumbered paragraph
2. Another numbered paragraph
```

**Expected Behavior:**

- Paragraph 1: numbered "1"
- Unnumbered paragraph: no numbering (treated as regular paragraph)
- Paragraph 2: numbered "2"

---

## Appendix B: Implementation Checklist

### Parser

- [ ] Section header detection
- [ ] Numbering marker recognition
- [ ] Section state management
- [ ] Paragraph numbering assignment
- [ ] AST node creation

### Renderer

- [ ] Ordered list generation
- [ ] List item numbering
- [ ] Nesting handling
- [ ] HTML output

### Tests

- [ ] Basic numbering test
- [ ] Multiple sections test
- [ ] Nested sections test
- [ ] Empty section test
- [ ] Continuation test
- [ ] Compatibility test

---

## License

This specification is part of the MD Numbered Sections project and is licensed under the MIT License.

See the main repository for license details.

---

*This specification was written for the MD Numbered Sections extension and is maintained by Bebleo Solutions Inc.*
