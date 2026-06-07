'use client'

import { useState } from 'react'
import { toast } from 'sonner'

export function CopyPromptButton({ promptText }: { promptText: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText)
      setCopied(true)
      toast.success('Prompt copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy prompt.')
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="detail-btn detail-btn-primary"
    >
      {copied ? '✓ Copied' : 'Copy Prompt'}
    </button>
  )
}
