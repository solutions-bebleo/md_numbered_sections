/**
 * MD Numbered Sections - TypeScript Implementation Example
 * 
 * This example demonstrates how to use the MD Numbered Sections extension
 * with TypeScript/JavaScript Markdown libraries.
 * 
 * Supported libraries:
 * - commonmark.js
 * - markdown-it
 * - remark (remark-parse + remark-stringify)
 */

// ============================================================================
// Example 1: Using markdown-it
// ============================================================================

import MarkdownIt = require('markdown-it');
import type { Plugin } from 'markdown-it';

interface NumberedSectionsOptions {
  /** Enable/disable numbered sections */
  enabled?: boolean;
  /** Starting number for each section */
  startNumber?: number;
  /** Maximum number of digits */
  maxDigits?: number;
}

interface NumberedSectionsPluginOptions {
  options: NumberedSectionsOptions;
}

/**
 * Plugin for adding numbered paragraphs to Markdown sections.
 * 
 * This plugin parses numbered paragraphs (1., 2., 3., etc.) and renders
 * them as ordered lists while preserving the numbering.
 */
export class NumberedSectionsPlugin implements Plugin {
  private options: NumberedSectionsOptions;
  
  constructor(options: NumberedSectionsPluginOptions) {
    this.options = options.options || {
      enabled: true,
      startNumber: 1,
      maxDigits: 999,
    };
  }
  
  markdown(md: MarkdownIt, opts: any): void {
    if (!this.options.enabled) {
      return;
    }
    
    // Add rule for parsing numbered paragraphs
    const originalParagraphRule = md.rules.paragraph;
    
    md.rules.paragraph = (state) => {
      const result = originalParagraphRule(state);
      
      // Check for numbered paragraphs
      const token = state.tokens[state.pos];
      if (token.type === 'paragraph') {
        this.processNumberedParagraphs(token);
      }
      
      return result;
    };
  }
  
  /**
   * Process a paragraph token to extract and render numbered paragraphs.
   */
  private processNumberedParagraphs(token: any): void {
    const content = token.content;
    const lines = content.split('\n');
    
    const numberedLines: string[] = [];
    const regularLines: string[] = [];
    
    for (const line of lines) {
      if (this.isNumberedParagraph(line)) {
        numberedLines.push(line);
      } else {
        regularLines.push(line);
      }
    }
    
    // Render numbered lines as ordered list
    if (numberedLines.length > 0) {
      this.renderNumberedList(numberedLines, token);
    }
    
    // Render regular lines as paragraphs
    for (const line of regularLines) {
      if (line.trim()) {
        this.addParagraphToken(line, token);
      }
    }
  }
  
  /**
   * Check if a line is a numbered paragraph.
   */
  private isNumberedParagraph(line: string): boolean {
    const match = line.match(/^\s*(\d+)\.\s/);
    return match !== null;
  }
  
  /**
   * Render numbered paragraphs as an ordered list.
   */
  private renderNumberedList(lines: string[], token: any): void {
    const startNumber = this.options.startNumber;
    const maxDigits = this.options.maxDigits;
    
    // Create opening ordered list token
    const olToken: any = {
      type: 'ordered_list',
      tag: 'ol',
      attrs: [],
      children: [],
      map: [],
      level: token.level,
      marked: false,
      info: '',
      content: '',
      meta: null,
    };
    
    olToken.attrs.push({
      type: 'attr',
      attr: 'start',
      value: startNumber.toString(),
      lock: false,
    });
    
    olToken.children = [];
    
    for (const line of lines) {
      const match = line.match(/^\s*(\d+)\.\s(.+)$/);
      if (match) {
        const number = parseInt(match[1]);
        const text = match[2];
        
        // Create list item token
        const liToken: any = {
          type: 'list_item_open',
          tag: 'li',
          attrs: [],
          children: [],
          map: [],
          level: token.level + 1,
          marked: true,
          info: '',
          content: '',
          meta: null,
        };
        
        // Add ordered list attributes
        liToken.attrs.push({
          type: 'attr',
          attr: 'ol',
          value: '',
          lock: false,
        });
        
        // Add ordered list start attribute
        liToken.attrs.push({
          type: 'attr',
          attr: 'start',
          value: number.toString(),
          lock: false,
        });
        
        // Create inline token for the text
        const inlineToken: any = {
          type: 'inline',
          tag: '',
          attrs: [],
          children: [],
          map: [],
          level: token.level + 2,
          marked: false,
          info: '',
          content: text,
          meta: null,
        };
        
        inlineToken.children = this.tokenizeInlineText(text);
        
        liToken.children = [inlineToken];
        olToken.children.push(liToken);
      }
    }
    
    // Create closing ordered list token
    const olCloseToken: any = {
      type: 'ordered_list_close',
      tag: '/ol',
      attrs: [],
      children: [],
      map: [],
      level: token.level,
      marked: false,
      info: '',
      content: '',
      meta: null,
    };
    
    // Insert tokens
    const paragraphIndex = token.children ? token.children.findIndex((c: any) => c.type === 'paragraph') : -1;
    
    if (paragraphIndex >= 0) {
      // Replace paragraph with ol and its children
      token.children.splice(paragraphIndex, 1, olToken, ...olToken.children, olCloseToken);
    }
  }
  
  /**
   * Tokenize inline text (simplified).
   */
  private tokenizeInlineText(text: string): any[] {
    // Simplified inline tokenization
    // In production, use markdown-it's inline parser
    return [{
      type: 'text',
      tag: '',
      attrs: [],
      children: [],
      map: [],
      level: 0,
      marked: false,
      info: '',
      content: text,
      meta: null,
    }];
  }
  
  /**
   * Add a regular paragraph token.
   */
  private addParagraphToken(content: string, token: any): void {
    const paraToken: any = {
      type: 'paragraph',
      tag: 'p',
      attrs: [],
      children: [],
      map: [],
      level: token.level,
      marked: false,
      info: '',
      content: content,
      meta: null,
    };
    
    paraToken.children = this.tokenizeInlineText(content);
    token.children.push(paraToken);
  }
}

// ============================================================================
// Example 2: Using remark
// ============================================================================

import { unified } from 'unified';
import { remark } from 'remark';
import { remarkGfm } from 'remark-gfm';

interface NumberedRemarkPlugin {
  name: string;
  visitors: {
    paragraph: (tree: any) => void;
  };
}

/**
 * Remark plugin for numbered sections.
 */
export const numberedSectionsPlugin: NumberedRemarkPlugin = {
  name: 'numbered-sections',
  
  visitors: {
    paragraph: (tree: any) => {
      // Process each paragraph
      for (const child of tree.children) {
        if (child.type === 'paragraph') {
          this.processParagraph(child);
        }
      }
    },
  },
};

/**
 * Process a paragraph node for numbered content.
 */
function processParagraph(node: any): void {
  const lines = node.value.split('\n');
  const numberedLines: string[] = [];
  const regularLines: string[] = [];
  
  for (const line of lines) {
    if (line.match(/^\s*\d+\.\s/)) {
      numberedLines.push(line);
    } else {
      regularLines.push(line);
    }
  }
  
  // Replace paragraph with ordered list if it has numbered lines
  if (numberedLines.length > 0) {
    const olNode = {
      type: 'ordered_list',
      value: '',
      children: [],
    };
    
    for (const line of numberedLines) {
      const match = line.match(/^\s*(\d+)\.\s(.+)$/);
      if (match) {
        const number = parseInt(match[1]);
        const text = match[2];
        
        const liNode = {
          type: 'list_item',
          value: text,
          children: [],
        };
        
        olNode.children.push(liNode);
      }
    }
    
    // Replace paragraph with ordered list
    node.replaceWith(olNode);
  }
  
  // Add regular lines as new paragraphs
  for (const line of regularLines) {
    if (line.trim()) {
      const paraNode = {
        type: 'paragraph',
        value: line,
        children: [],
      };
      
      node.children.push(paraNode);
    }
  }
}

/**
 * Create a remark processor with numbered sections support.
 */
export function createRemarkWithNumberedSections(): any {
  const processor = unified()
    .use(remarkGfm) // GitHub Flavored Markdown
    .use(numberedSectionsPlugin);
  
  return processor;
}

// ============================================================================
// Example 3: Using commonmark.js
// ============================================================================

import * as commonmark from 'commonmark';

/**
 * CommonMark extension for numbered sections.
 * 
 * Note: commonmark.js has a limited extension API.
 * This example shows how to preprocess input to add numbered list markers.
 */
export function commonmarkNumberedSectionsExtension(options: {
  enabled?: boolean;
  startNumber?: number;
}): void {
  if (!options.enabled) {
    return;
  }
  
  const startNumber = options.startNumber || 1;
  
  // Preprocess input to convert numbered paragraphs to ordered lists
  commonmark.preprocess = (input: string): string => {
    // This is a simplified example
    // In production, you'd need to parse and restructure the AST
    return input;
  };
}

// ============================================================================
// Example 4: Complete Usage Example
// ============================================================================

/**
 * Example showing how to use numbered sections with markdown-it.
 */
export function exampleUsage(): string {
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

## Quick Start

1. Run the setup script
2. Verify installation
3. Begin development

# Advanced Usage

1. Configure custom options
2. Use the API
3. Handle errors
`;
  
  // Render to HTML
  const htmlOutput = md.render(markdownInput);
  
  return htmlOutput;
}

// ============================================================================
// Example 5: Test Cases
// ============================================================================

/**
 * Test basic paragraph numbering.
 */
export function testBasicNumbering(): boolean {
  const md = new MarkdownIt('numbered-sections');
  md.use(NumberedSectionsPlugin, {
    options: { enabled: true },
  });
  
  const inputText = `
# Section

1. First paragraph
2. Second paragraph
`;
  
  const output = md.render(inputText);
  
  // Verify numbering
  if (!output.includes('1. First paragraph')) {
    throw new Error('First paragraph not numbered correctly');
  }
  
  if (!output.includes('2. Second paragraph')) {
    throw new Error('Second paragraph not numbered correctly');
  }
  
  if (!output.includes('<ol>')) {
    throw new Error('Ordered list not created');
  }
  
  return true;
}

/**
 * Test nested sections.
 */
export function testNestedSections(): boolean {
  const md = new MarkdownIt('numbered-sections');
  md.use(NumberedSectionsPlugin, {
    options: { enabled: true },
  });
  
  const inputText = `
# Chapter 1

1. Introduction

## Section 1.1

1. First subsection paragraph
2. Second subsection paragraph
`;
  
  const output = md.render(inputText);
  
  // Verify both sections have their own numbering
  if (!output.includes('1. Introduction')) {
    throw new Error('Chapter introduction not numbered');
  }
  
  if (!output.includes('1. First subsection paragraph')) {
    throw new Error('Subsection paragraph not numbered');
  }
  
  if (!output.includes('2. Second subsection paragraph')) {
    throw new Error('Second subsection paragraph not numbered');
  }
  
  return true;
}

/**
 * Test mixed content.
 */
export function testMixedContent(): boolean {
  const md = new MarkdownIt('numbered-sections');
  md.use(NumberedSectionsPlugin, {
    options: { enabled: true },
  });
  
  const inputText = `
# Features

Regular paragraph without numbering

1. First numbered item
2. Second numbered item

Another regular paragraph
`;
  
  const output = md.render(inputText);
  
  // Verify numbered items are in ordered list
  if (!output.includes('<ol>')) {
    throw new Error('Ordered list not created for numbered items');
  }
  
  // Verify regular paragraphs are not in ordered list
  if (!output.includes('<p>Regular paragraph without numbering</p>')) {
    throw new Error('Regular paragraph not rendered correctly');
  }
  
  return true;
}

// ============================================================================
// Main entry point for testing
// ============================================================================

/**
 * Run all examples and tests.
 */
export function runExamples(): void {
  console.log('Running MD Numbered Sections TypeScript examples...\n');
  
  // Run example
  const htmlOutput = exampleUsage();
  console.log('=== HTML Output ===');
  console.log(htmlOutput);
  
  // Run tests
  console.log('\nRunning tests...\n');
  
  try {
    testBasicNumbering();
    console.log('✓ Basic numbering test passed');
  } catch (error) {
    console.error('✗ Basic numbering test failed:', error);
  }
  
  try {
    testNestedSections();
    console.log('✓ Nested sections test passed');
  } catch (error) {
    console.error('✗ Nested sections test failed:', error);
  }
  
  try {
    testMixedContent();
    console.log('✓ Mixed content test passed');
  } catch (error) {
    console.error('✗ Mixed content test failed:', error);
  }
  
  console.log('\n✓ All tests completed!');
}

// ============================================================================
// Export types for use in other modules
// ============================================================================

export interface NumberedParagraph {
  number: number;
  text: string;
}

export interface Section {
  title: string;
  level: number;
  paragraphs: NumberedParagraph[];
}

export interface Document {
  sections: Section[];
}
