# Test Cases for Numbered Sections Extension

This document contains comprehensive test cases for the Numbered Sections extension.

---

## Test Case Categories

1. **Basic Numbering** - Fundamental paragraph numbering
2. **Section Structure** - Section headers and hierarchy
3. **Continuation** - Numbering across sections
4. **Edge Cases** - Boundary conditions and special cases
5. **Compatibility** - CommonMark compatibility tests
6. **Performance** - Large document handling

---

## 1. Basic Numbering

### TC-001: Single Paragraph in Section

**Input:**
```markdown
# Introduction

1. Welcome to the documentation
```

**Expected Output (HTML):**
```html
<h1 id="introduction">Introduction</h1>
<ol>
  <li><p>1. Welcome to the documentation</p></li>
</ol>
```

**Expected Output (Markdown):**
```markdown
# Introduction

1. 1. Welcome to the documentation
```

**Validation:**
- [ ] Section header rendered correctly
- [ ] Paragraph numbered "1"
- [ ] Ordered list generated

---

### TC-002: Multiple Paragraphs in Section

**Input:**
```markdown
# Getting Started

1. Install the package
2. Configure your environment
3. Initialize the application
```

**Expected Output (HTML):**
```html
<h1 id="getting-started">Getting Started</h1>
<ol>
  <li><p>1. Install the package</p></li>
  <li><p>2. Configure your environment</p></li>
  <li><p>3. Initialize the application</p></li>
</ol>
```

**Validation:**
- [ ] All three paragraphs numbered
- [ ] Numbers are sequential (1, 2, 3)
- [ ] Ordered list with correct numbering

---

### TC-003: Mixed Numbered and Unnumbered Paragraphs

**Input:**
```markdown
# Features

1. Real-time updates
Regular paragraph without numbering
2. Offline support
3. Multi-device sync
```

**Expected Output (HTML):**
```html
<h1 id="features">Features</h1>
<ol>
  <li><p>1. Real-time updates</p></li>
</ol>
<p>Regular paragraph without numbering</p>
<ol>
  <li><p>2. Offline support</p></li>
  <li><p>3. Multi-device sync</p></li>
</ol>
```

**Validation:**
- [ ] First paragraph numbered "1"
- [ ] Unnumbered paragraph stands alone
- [ ] Second ordered list starts at "2"

---

## 2. Section Structure

### TC-004: Multiple Top-Level Sections

**Input:**
```markdown
# Section 1

1. First paragraph

# Section 2

1. Second paragraph

# Section 3

1. Third paragraph
```

**Expected Output (HTML):**
```html
<h1 id="section-1">Section 1</h1>
<ol>
  <li><p>1. First paragraph</p></li>
</ol>
<h1 id="section-2">Section 2</h1>
<ol>
  <li><p>1. Second paragraph</p></li>
</ol>
<h1 id="section-3">Section 3</h1>
<ol>
  <li><p>1. Third paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Each section resets numbering to "1"
- [ ] Three separate ordered lists
- [ ] Section headers rendered correctly

---

### TC-005: Nested Section Hierarchy

**Input:**
```markdown
# API Reference

## Authentication

1. All requests require authentication
2. Use API key for basic auth

### API Keys

1. Generate keys from dashboard
2. Store keys securely

## Rate Limiting

1. Requests limited to 100 per minute
2. Exceeding limits returns 429
```

**Expected Output (HTML):**
```html
<h1 id="api-reference">API Reference</h1>
<h2 id="authentication">Authentication</h2>
<ol>
  <li><p>1. All requests require authentication</p></li>
  <li><p>2. Use API key for basic auth</p></li>
</ol>
<h3 id="api-keys">API Keys</h3>
<ol>
  <li><p>1. Generate keys from dashboard</p></li>
  <li><p>2. Store keys securely</p></li>
</ol>
<h2 id="rate-limiting">Rate Limiting</h2>
<ol>
  <li><p>1. Requests limited to 100 per minute</p></li>
  <li><p>2. Exceeding limits returns 429</p></li>
</ol>
```

**Validation:**
- [ ] Level 1 section: "API Reference"
- [ ] Level 2 sections: "Authentication", "Rate Limiting"
- [ ] Level 3 section: "API Keys"
- [ ] Each section has independent numbering starting at "1"

---

### TC-006: Deep Nesting (4 Levels)

**Input:**
```markdown
# Documentation

## Chapter 1

### Section 1.1

#### Subsection 1.1.1

1. First level paragraph
2. Second level paragraph
```

**Expected Output (HTML):**
```html
<h1 id="documentation">Documentation</h1>
<h2 id="chapter-1">Chapter 1</h2>
<h3 id="section-1-1">Section 1.1</h3>
<h4 id="subsection-1-1-1">Subsection 1.1.1</h4>
<ol>
  <li><p>1. First level paragraph</p></li>
  <li><p>2. Second level paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Four levels of headers rendered
- [ ] Nested paragraphs numbered independently
- [ ] Proper indentation in hierarchy

---

## 3. Continuation

### TC-007: Continuation Across Sections (Same Level)

**Input:**
```markdown
# Chapter 1

1. Introduction
2. Background
3. Overview

# Chapter 2

1. Introduction
2. Background
3. Overview
```

**Expected Output (HTML):**
```html
<h1 id="chapter-1">Chapter 1</h1>
<ol>
  <li><p>1. Introduction</p></li>
  <li><p>2. Background</p></li>
  <li><p>3. Overview</p></li>
</ol>
<h1 id="chapter-2">Chapter 2</h1>
<ol>
  <li><p>1. Introduction</p></li>
  <li><p>2. Background</p></li>
  <li><p>3. Overview</p></li>
</ol>
```

**Validation:**
- [ ] Each section resets to "1"
- [ ] Sections are independent
- [ ] No cross-section numbering

---

### TC-008: Continuation Within Same Section

**Input:**
```markdown
# Getting Started

1. Install dependencies
2. Configure settings

## Quick Start

1. Run the application
2. Verify installation
3. Begin development
```

**Expected Output (HTML):**
```html
<h1 id="getting-started">Getting Started</h1>
<ol>
  <li><p>1. Install dependencies</p></li>
  <li><p>2. Configure settings</p></li>
</ol>
<h2 id="quick-start">Quick Start</h2>
<ol>
  <li><p>1. Run the application</p></li>
  <li><p>2. Verify installation</p></li>
  <li><p>3. Begin development</p></li>
</ol>
```

**Validation:**
- [ ] Each section resets numbering
- [ ] Nested section has independent numbering
- [ ] Continuation resets at section boundary

---

### TC-009: Continuation with Explicit Continuation Marker

**Input:**
```markdown
# Part 1

1. Chapter 1
2. Chapter 2
3. Chapter 3

# Part 2

2. Chapter 4 (continues from Part 1)
3. Chapter 5
```

**Expected Output (HTML):**
```html
<h1 id="part-1">Part 1</h1>
<ol>
  <li><p>1. Chapter 1</p></li>
  <li><p>2. Chapter 2</p></li>
  <li><p>3. Chapter 3</p></li>
</ol>
<h1 id="part-2">Part 2</h1>
<ol>
  <li><p>2. Chapter 4 (continues from Part 1)</p></li>
  <li><p>3. Chapter 5</p></li>
</ol>
```

**Validation:**
- [ ] Part 1 ends at "3"
- [ ] Part 2 continues at "2"
- [ ] Continuation marker preserved in text

---

## 4. Edge Cases

### TC-010: Empty Section

**Input:**
```markdown
# Section 1

1. First paragraph

# Section 2

1. Second paragraph
```

**Expected Output (HTML):**
```html
<h1 id="section-1">Section 1</h1>
<ol>
  <li><p>1. First paragraph</p></li>
</ol>
<h1 id="section-2">Section 2</h1>
<ol>
  <li><p>1. Second paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Empty sections don't affect numbering
- [ ] Each section starts fresh at "1"

---

### TC-011: Paragraph Without Numbering Marker

**Input:**
```markdown
# Section

Regular paragraph without number
1. Numbered paragraph
Another regular paragraph
2. Another numbered paragraph
```

**Expected Output (HTML):**
```html
<h1 id="section">Section</h1>
<p>Regular paragraph without number</p>
<ol>
  <li><p>1. Numbered paragraph</p></li>
</ol>
<p>Another regular paragraph</p>
<ol>
  <li><p>2. Another numbered paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Unnumbered paragraphs stand alone
- [ ] Numbered paragraphs in ordered lists
- [ ] Numbering resets between numbered groups

---

### TC-012: Only Unnumbered Paragraphs

**Input:**
```markdown
# Section

Regular paragraph 1
Another regular paragraph
Final paragraph
```

**Expected Output (HTML):**
```html
<h1 id="section">Section</h1>
<p>Regular paragraph 1</p>
<p>Another regular paragraph</p>
<p>Final paragraph</p>
```

**Validation:**
- [ ] No ordered list generated
- [ ] All paragraphs as regular paragraphs
- [ ] No numbering applied

---

### TC-013: Multiple Numbering Markers on Same Line

**Input:**
```markdown
# Section

1. First paragraph
1. Second paragraph with same number
2. Third paragraph
```

**Expected Output (HTML):**
```html
<h1 id="section">Section</h1>
<ol>
  <li><p>1. First paragraph</p></li>
  <li><p>1. Second paragraph with same number</p></li>
  <li><p>2. Third paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Duplicate numbers allowed (not enforced)
- [ ] Sequential numbering continues
- [ ] No error on duplicate numbers

---

## 5. Compatibility

### TC-014: CommonMark Document Without Extension Syntax

**Input:**
```markdown
# Regular Header

This is a regular paragraph.

## Another Header

Another paragraph here.
```

**Expected Output (HTML):**
```html
<h1 id="regular-header">Regular Header</h1>
<p>This is a regular paragraph.</p>
<h2 id="another-header">Another Header</h2>
<p>Another paragraph here.</p>
```

**Validation:**
- [ ] No ordered lists generated
- [ ] No numbering applied
- [ ] Pure CommonMark behavior preserved

---

### TC-015: Mixed CommonMark and Numbered Sections

**Input:**
```markdown
# Introduction

This is an unnumbered introduction.

1. First numbered section

## Features

Regular feature description
1. Feature one
2. Feature two

## Conclusion

Final unnumbered paragraph
```

**Expected Output (HTML):**
```html
<h1 id="introduction">Introduction</h1>
<p>This is an unnumbered introduction.</p>
<ol>
  <li><p>1. First numbered section</p></li>
</ol>
<h2 id="features">Features</h2>
<p>Regular feature description</p>
<ol>
  <li><p>1. Feature one</p></li>
  <li><p>2. Feature two</p></li>
</ol>
<h2 id="conclusion">Conclusion</h2>
<p>Final unnumbered paragraph</p>
```

**Validation:**
- [ ] Unnumbered content as regular paragraphs
- [ ] Numbered content in ordered lists
- [ ] Seamless integration with CommonMark

---

### TC-016: Code Blocks Within Numbered Sections

**Input:**
```markdown
# Code Example

1. Here is the code:

\`\`\`javascript
console.log('Hello, World!');
\`\`\`

2. Explanation of the code
```

**Expected Output (HTML):**
```html
<h1 id="code-example">Code Example</h1>
<ol>
  <li><p>1. Here is the code:</p>
<pre><code class="language-javascript">console.log('Hello, World!');</code></pre>
</li>
  <li><p>2. Explanation of the code</p></li>
</ol>
```

**Validation:**
- [ ] Code block within ordered list
- [ ] Paragraph numbers preserved
- [ ] Code block syntax preserved

---

## 6. Performance

### TC-017: Large Document with Many Sections

**Input:**
```markdown
# Chapter 1

1. Section 1.1 paragraph
2. Section 1.1 paragraph

## Section 1.2

1. Section 1.2 paragraph
2. Section 1.2 paragraph

# Chapter 2

1. Section 2.1 paragraph
2. Section 2.1 paragraph
... (repeat for 100 chapters)
```

**Expected Output (HTML):**
- 100 ordered lists
- Each list with 2 paragraphs
- Total: 200 numbered paragraphs

**Validation:**
- [ ] Rendering completes in under 1 second
- [ ] All paragraphs numbered correctly
- [ ] No memory leaks

---

### TC-018: Deep Nesting Performance

**Input:**
```markdown
# Level 1

## Level 2

### Level 3

#### Level 4

##### Level 5

###### Level 6

1. Deepest level paragraph
```

**Expected Output (HTML):**
```html
<h1 id="level-1">Level 1</h1>
<h2 id="level-2">Level 2</h2>
<h3 id="level-3">Level 3</h3>
<h4 id="level-4">Level 4</h4>
<h5 id="level-5">Level 5</h5>
<h6 id="level-6">Level 6</h6>
<ol>
  <li><p>1. Deepest level paragraph</p></li>
</ol>
```

**Validation:**
- [ ] Six levels of nesting supported
- [ ] Rendering completes quickly
- [ ] No stack overflow errors

---

## Test Execution

### Automated Testing

Create test files in the following format:

**HTML Renderer Tests:**
```typescript
describe('NumberedSectionsRenderer', () => {
  it('TC-001: Single paragraph in section', () => {
    const input = `# Introduction\n\n1. Welcome`;
    const expected = '<h1 id="introduction">Introduction</h1>\n<ol>\n  <li><p>1. Welcome</p></li>\n</ol>';
    const result = renderer.render(parser.parse(input));
    expect(result).toBe(expected);
  });
});
```

**Markdown Renderer Tests:**
```typescript
describe('MarkdownRenderer', () => {
  it('TC-001: Single paragraph in section', () => {
    const input = `# Introduction\n\n1. Welcome`;
    const expected = '# Introduction\n\n1. 1. Welcome';
    const result = markdownRenderer.render(parser.parse(input));
    expect(result).toBe(expected);
  });
});
```

### Manual Testing

1. Create test markdown files
2. Render to HTML and Markdown
3. Verify output matches expected
4. Check browser compatibility

---

## Test Results

| Test Case | Status | Notes |
|-----------|--------|-------|
| TC-001 | [ ] | Basic single paragraph |
| TC-002 | [ ] | Multiple paragraphs |
| TC-003 | [ ] | Mixed numbered/unnumbered |
| TC-004 | [ ] | Multiple top-level sections |
| TC-005 | [ ] | Nested hierarchy |
| TC-006 | [ ] | Deep nesting |
| TC-007 | [ ] | Continuation same level |
| TC-008 | [ ] | Continuation within section |
| TC-009 | [ ] | Explicit continuation |
| TC-010 | [ ] | Empty section |
| TC-011 | [ ] | No numbering marker |
| TC-012 | [ ] | Only unnumbered |
| TC-013 | [ ] | Duplicate markers |
| TC-014 | [ ] | CommonMark compatibility |
| TC-015 | [ ] | Mixed content |
| TC-016 | [ ] | Code blocks |
| TC-017 | [ ] | Large document |
| TC-018 | [ ] | Deep nesting |

---

*Test cases maintained by Bebleo Solutions Inc.*
