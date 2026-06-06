'use client'

type LexicalInlineNode = {
  type?: string
  text?: string
  format?: number
  children?: LexicalInlineNode[]
  [key: string]: unknown
}

type LexicalNode = LexicalInlineNode & {
  tag?: string
}

type LexicalContent = {
  root?: {
    children?: LexicalNode[]
    [key: string]: unknown
  }
  [key: string]: unknown
}

export function RichTextRenderer({ content }: { content: LexicalContent | null | undefined }) {
  if (!content?.root?.children) return null

  return (
    <>
      {content.root.children.map((node, index) => {
        switch (node.type) {
          case 'paragraph':
            return (
              <p key={index}>
                {node.children?.map((child, ci) => renderInline(child, ci))}
              </p>
            )
          case 'heading': {
            const tag = node.tag || 'h2'
            const HeadingTag = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)
              ? (tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6')
              : 'h2'
            return (
              <HeadingTag key={index}>
                {node.children?.map((child, ci) => renderInline(child, ci))}
              </HeadingTag>
            )
          }
          case 'list': {
            const ListTag = node.listType === 'number' ? 'ol' : 'ul'
            return (
              <ListTag key={index}>
                {node.children?.map((child, ci) => (
                  <li key={ci}>
                    {child.children?.map((c, i) => renderInline(c, i))}
                  </li>
                ))}
              </ListTag>
            )
          }
          case 'quote':
            return (
              <blockquote key={index}>
                {node.children?.map((child, ci) => renderInline(child, ci))}
              </blockquote>
            )
          default:
            return (
              <p key={index}>
                {node.children?.map((child, ci) => renderInline(child, ci))}
              </p>
            )
        }
      })}
    </>
  )
}

function renderInline(child: LexicalInlineNode, index: number) {
  if (child.type === 'text' && child.text) {
    let text = <>{child.text}</>
    if (child.format !== undefined) {
      if (child.format & 1) text = <strong key={index}>{text}</strong>
      if (child.format & 2) text = <em key={index}>{text}</em>
      if (child.format & 4) text = <u key={index}>{text}</u>
      if (child.format & 8) text = <s key={index}>{text}</s>
    }
    return <span key={index}>{text}</span>
  }
  if (child.type === 'linebreak') {
    return <br key={index} />
  }
  if (child.children?.length) {
    return <span key={index}>{child.children.map((nested, i) => renderInline(nested, i))}</span>
  }
  return null
}
