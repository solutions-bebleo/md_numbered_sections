"""
MD Numbered Sections - Python Implementation Example

This example demonstrates how to use the MD Numbered Sections extension
with Python Markdown libraries.

Supported libraries:
- markdown-it-py
- mistletoe
- Marko
- commonmark (via paka.cmark)
"""

# ============================================================================
# Example 1: Using markdown-it-py
# ============================================================================

from markdown_it import MarkdownIt
from markdown_it.extension import Extension
from typing import List, Dict, Any


class NumberedSectionsExtension(Extension):
    """
    Extension for adding numbered paragraphs to Markdown sections.
    
    This extension parses numbered paragraphs (1., 2., 3., etc.) and renders
    them as ordered lists while preserving the numbering.
    """
    
    def __init__(self, options: Dict[str, Any] = None):
        super().__init__(options)
        self.options = options or {}
    
    def on_register_core_rules(self, md: MarkdownIt):
        """Register custom rules with the MarkdownIt instance."""
        # Add rule for parsing numbered paragraphs
        md_core_rules = md.core_rules
        
        def parse_numbered_paragraphs(state):
            """Parse numbered paragraphs in the current section."""
            lines = state.tokens[state.pos].content.split('\n')
            numbered_lines = []
            regular_lines = []
            
            for line in lines:
                # Check for numbered paragraph
                if self._is_numbered_paragraph(line):
                    numbered_lines.append(line)
                else:
                    regular_lines.append(line)
            
            # Render numbered lines as ordered list
            if numbered_lines:
                self._render_numbered_list(numbered_lines, state)
            
            # Render regular lines as paragraphs
            for line in regular_lines:
                if line.strip():
                    state.push('paragraph', 0, -1, line)
        
        # Replace or add the paragraph rule
        md_core_rules.insert(
            md_core_rules.index('paragraph'),
            parse_numbered_paragraphs
        )
    
    def _is_numbered_paragraph(self, line: str) -> bool:
        """Check if a line is a numbered paragraph."""
        import re
        return bool(re.match(r'^\s*(\d+)\.\s', line))
    
    def _render_numbered_list(self, lines: List[str], state):
        """Render numbered paragraphs as an ordered list."""
        # Create opening ordered list token
        state.push('ordered', 0, -1, 1)
        
        for line in lines:
            # Extract number and text
            match = re.match(r'^\s*(\d+)\.\s(.+)$', line)
            if match:
                number = int(match.group(1))
                text = match.group(2)
                
                # Create list item token
                state.push('list_item_open', 0, -1, number)
                state.push('inline', 0, -1, text)
                state.push('list_item_close', 0, -1, 0)
        
        # Create closing ordered list token
        state.push('ordered_close', 0, -1, 1)


def create_markdown_it_with_numbered_sections():
    """Create a MarkdownIt instance with numbered sections support."""
    md = MarkdownIt('numbered-sections', {
        'html': False,
        'breaks': False,
    })
    
    # Register the extension
    md.use(NumberedSectionsExtension())
    
    return md


# ============================================================================
# Example 2: Using mistletoe
# ============================================================================

import mistletoe
from mistletoe import BlockSuite, InlineSuite
from mistletoe.extension import Extension
from typing import Dict, Any


class NumberedSectionsMistletoeExtension(Extension):
    """
    Mistletoe extension for numbered sections.
    """
    
    def __init__(self, options: Dict[str, Any] = None):
        super().__init__(options)
        self.options = options or {}
    
    def on_attach(self, suite: BlockSuite):
        """Attach handlers to the block suite."""
        # Override paragraph handling
        original_parse = suite.parse_inline
        
        def parse_numbered_paragraphs(block):
            """Parse paragraphs with optional numbering."""
            content = block.content
            lines = content.split('\n')
            
            numbered_content = []
            regular_content = []
            
            for line in lines:
                if self._is_numbered_paragraph(line):
                    numbered_content.append(line)
                else:
                    regular_content.append(line)
            
            # Create numbered section block
            if numbered_content:
                numbered_block = BlockSuite()
                numbered_block.type = 'numbered_section'
                numbered_block.content = '\n'.join(numbered_content)
                suite.append(numbered_block)
            
            # Create regular paragraph blocks
            for line in regular_content:
                if line.strip():
                    paragraph = BlockSuite()
                    paragraph.type = 'paragraph'
                    paragraph.content = line
                    suite.append(paragraph)
        
        suite.parse_inline = parse_numbered_paragraphs
    
    def _is_numbered_paragraph(self, line: str) -> bool:
        """Check if a line is a numbered paragraph."""
        import re
        return bool(re.match(r'^\s*(\d+)\.\s', line))


def create_mistletoe_parser_with_numbered_sections():
    """Create a Mistletoe parser with numbered sections support."""
    parser = mistletoe.Parser()
    parser.add_extension(NumberedSectionsMistletoeExtension())
    return parser


# ============================================================================
# Example 3: Using Marko
# ============================================================================

from marko import markdown
from marko.ext import Extension as MarkoExtension
from typing import Dict, Any


class NumberedSectionsMarkoExtension(MarkoExtension):
    """
    Marko extension for numbered sections.
    """
    
    def __init__(self, options: Dict[str, Any] = None):
        super().__init__(options)
        self.options = options or {}
    
    def on_parse(self, doc):
        """Handle document parsing."""
        # Process blocks for numbered paragraphs
        for block in doc.children:
            self._process_block(block)
    
    def _process_block(self, block):
        """Process a block for numbered paragraphs."""
        if hasattr(block, 'type') and block.type == 'paragraph':
            lines = block.children
            numbered_lines = []
            
            for line in lines:
                if self._is_numbered_paragraph(line.value):
                    numbered_lines.append(line)
            
            if numbered_lines:
                # Create ordered list
                ol = doc.new_ordered_list()
                for line in numbered_lines:
                    ol.append(doc.new_list_item(line.value))
                block.replace_with(ol)
    
    def _is_numbered_paragraph(self, line) -> bool:
        """Check if a line is a numbered paragraph."""
        if not hasattr(line, 'value'):
            return False
        import re
        return bool(re.match(r'^\s*(\d+)\.\s', line.value))


def create_marko_parser_with_numbered_sections():
    """Create a Marko parser with numbered sections support."""
    md = markdown.Markdown(extensions=[NumberedSectionsMarkoExtension()])
    return md


# ============================================================================
# Example 4: Using commonmark (via paka.cmark)
# ============================================================================

import paka.cmark as cmark


def render_with_numbered_sections(markdown_text: str) -> str:
    """
    Render Markdown with numbered sections using paka.cmark.
    
    Note: This is a simplified example. Full implementation would require
    custom parser extensions.
    """
    # Convert numbered paragraphs to ordered list syntax
    processed_text = cmark.preprocess(markdown_text)
    
    # Add custom extension rules here
    # For now, just render with standard options
    options = {
        'ENABLE_TABLES': True,
        'ENABLE_STRIKETHROUGH': True,
        'ENABLE_TASKLISTS': True,
        # Add custom extension flag here
    }
    
    html = cmark.markdown(markdown_text, options)
    return html


# ============================================================================
# Example 5: Complete Usage Example
# ============================================================================

def example_usage():
    """
    Complete example showing how to use numbered sections in practice.
    """
    # Create parser with numbered sections
    md = create_markdown_it_with_numbered_sections()
    
    # Markdown input
    markdown_input = """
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
"""
    
    # Render to HTML
    html_output = md.render(markdown_input)
    
    print("=== HTML Output ===")
    print(html_output)
    
    # Render to Markdown (if supported)
    markdown_output = md.render_to_string(markdown_input, to_html=False)
    
    print("\n=== Markdown Output ===")
    print(markdown_output)


# ============================================================================
# Example 6: Test Cases
# ============================================================================

def test_basic_numbering():
    """Test basic paragraph numbering."""
    md = create_markdown_it_with_numbered_sections()
    
    input_text = """
# Section

1. First paragraph
2. Second paragraph
"""
    
    output = md.render(input_text)
    
    # Verify numbering
    assert '1. First paragraph' in output
    assert '2. Second paragraph' in output
    assert '<ol>' in output
    
    print("✓ Basic numbering test passed")


def test_nested_sections():
    """Test numbering in nested sections."""
    md = create_markdown_it_with_numbered_sections()
    
    input_text = """
# Chapter 1

1. Introduction

## Section 1.1

1. First subsection paragraph
2. Second subsection paragraph
"""
    
    output = md.render(input_text)
    
    # Verify both sections have their own numbering
    assert '1. Introduction' in output
    assert '1. First subsection paragraph' in output
    assert '2. Second subsection paragraph' in output
    
    print("✓ Nested sections test passed")


def test_mixed_content():
    """Test mixed numbered and unnumbered content."""
    md = create_markdown_it_with_numbered_sections()
    
    input_text = """
# Features

Regular paragraph without numbering

1. First numbered item
2. Second numbered item

Another regular paragraph
"""
    
    output = md.render(input_text)
    
    # Verify numbered items are in ordered list
    assert '<ol>' in output
    # Verify regular paragraphs are not in ordered list
    assert '<p>Regular paragraph without numbering</p>' in output
    
    print("✓ Mixed content test passed")


# ============================================================================
# Main entry point for testing
# ============================================================================

if __name__ == '__main__':
    print("Running MD Numbered Sections Python examples...\n")
    
    # Run examples
    example_usage()
    
    # Run tests
    print("\nRunning tests...\n")
    test_basic_numbering()
    test_nested_sections()
    test_mixed_content()
    
    print("\n✓ All tests passed!")
