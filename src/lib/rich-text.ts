/**
 * Rich text utilities for Lexical content — no Payload dependency.
 */

interface LexicalNode {
  type?: string
  text?: string
  children?: LexicalNode[]
  [key: string]: unknown
}

interface LexicalContent {
  root: {
    type: string
    children: LexicalNode[]
    [key: string]: unknown
  }
  [key: string]: unknown
}

/**
 * Recursively extract plain text from a Lexical rich text JSON object.
 */
export function lexicalToPlainText(content: LexicalContent | null | undefined): string {
  if (!content?.root?.children) return ''

  const extractText = (nodes: LexicalNode[]): string => {
    let text = ''
    for (const node of nodes) {
      if (node.text) {
        text += node.text
      }
      if (node.children && node.children.length > 0) {
        text += extractText(node.children)
      }
      if (node.type === 'paragraph' || node.type === 'heading') {
        text += ' '
      }
    }
    return text
  }

  return extractText(content.root.children).trim()
}

/**
 * Get a truncated plain-text excerpt from Lexical content.
 */
export function getExcerpt(
  content: LexicalContent | null | undefined,
  excerpt?: string | null,
  maxLength = 200,
): string {
  if (excerpt) return excerpt
  const plain = lexicalToPlainText(content)
  if (plain.length <= maxLength) return plain
  return plain.slice(0, maxLength).trimEnd() + '…'
}