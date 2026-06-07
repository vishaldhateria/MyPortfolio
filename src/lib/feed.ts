import type { Article, CaseStudy, Playbook, Prompt } from '../../payload-types'
import { getExcerpt, lexicalToPlainText } from '@/lib/rich-text'
import {
  getPublishedArticles,
  getPublishedCaseStudies,
  getPublishedPlaybooks,
  getPublishedPrompts,
  getPublishedTemplates,
} from '@/lib/payload'
import type { UnifiedFeedEntry } from '@/components/feed/unified-feed-client'

const personalThumbnails = {
  caseStudy: '/feed-images/profile-office.png',
  template: '/feed-images/strategy-session.png',
  prompt: '/feed-images/tech-portrait.png',
  playbook: '/feed-images/podcast-library.png',
  article: '/feed-images/ai-workspace.png',
}

const imageUrl = (value: unknown, fallback: string) => {
  const url =
    value && typeof value === 'object' && 'url' in value && typeof value.url === 'string'
      ? value.url
      : null

  // The seeded SVGs are useful placeholders, but the user supplied richer personal media.
  // Prefer those images so the feed feels closer to the AIHero reference with real thumbnails.
  if (!url || url.endsWith('.svg')) return fallback
  return url
}

const articleTags = (article: Article) => article.tags?.map((tag) => tag.tag).filter(Boolean) as string[] | undefined
const promptTags = (prompt: Prompt) => prompt.tags?.map((tag) => tag.tag).filter(Boolean) as string[] | undefined
const playbookTags = (playbook: Playbook) =>
  playbook.toolsUsed?.map((tool) => tool.tool).filter(Boolean) as string[] | undefined
const caseStudyTags = (caseStudy: CaseStudy) =>
  caseStudy.techStack?.map((tech) => tech.tech).filter(Boolean) as string[] | undefined

const fdeDescriptions = {
  article:
    'Field notes on turning rough AI ideas into shipped workflows — the kind of customer-facing engineering story that works well on LinkedIn.',
  playbook:
    'A practical FDE-style workflow: diagnose the customer problem, design the integration, ship the outcome, then document the lesson.',
  prompt:
    'Copy-ready technical editing prompt for publishing concise AI engineering updates and build-in-public LinkedIn posts.',
  template:
    'A launch brief template for packaging one build into a portfolio piece, LinkedIn post, resume bullet, and interview story.',
  caseStudy:
    'A CMS-backed content system showing how engineering work becomes a customer-ready publishing workflow instead of manual updates.',
}

export async function getUnifiedFeedEntries(): Promise<UnifiedFeedEntry[]> {
  const [articles, playbooks, prompts, templates, caseStudies] = await Promise.all([
    getPublishedArticles(1),
    getPublishedPlaybooks(1),
    getPublishedPrompts(1),
    getPublishedTemplates(1),
    getPublishedCaseStudies(1),
  ])

  return [
    ...articles.map((article): UnifiedFeedEntry => ({
      id: `article-${article.id}`,
      href: `/articles/${article.slug}`,
      title: article.title,
      type: article.category || 'Article',
      date: article.createdAt,
      description: getExcerpt(article.content, article.excerpt, 145) || fdeDescriptions.article,
      imageUrl: imageUrl(article.coverImage, personalThumbnails.article),
      placeholder: 'AI',
      tags: articleTags(article),
    })),
    ...playbooks.map((playbook): UnifiedFeedEntry => ({
      id: `playbook-${playbook.id}`,
      href: `/playbooks/${playbook.slug}`,
      title: playbook.title,
      type: 'Playbook',
      date: playbook.createdAt,
      description: fdeDescriptions.playbook || lexicalToPlainText(playbook.problem).slice(0, 145),
      imageUrl: imageUrl(playbook.coverImage, personalThumbnails.playbook),
      placeholder: 'PB',
      tags: playbookTags(playbook),
    })),
    ...prompts.map((prompt): UnifiedFeedEntry => ({
      id: `prompt-${prompt.id}`,
      href: `/prompts/${prompt.slug}`,
      title: prompt.title,
      type: prompt.category || 'Prompt',
      date: prompt.createdAt,
      description: prompt.description || fdeDescriptions.prompt || prompt.promptText.slice(0, 145),
      imageUrl: imageUrl(prompt.coverImage, personalThumbnails.prompt),
      placeholder: 'PR',
      tags: promptTags(prompt),
    })),
    ...templates.map((template): UnifiedFeedEntry => ({
      id: `template-${template.id}`,
      href: `/templates/${template.slug}`,
      title: template.title,
      type: 'Template',
      date: template.createdAt,
      description: template.description || fdeDescriptions.template,
      imageUrl: imageUrl(template.coverImage, personalThumbnails.template),
      placeholder: 'TM',
    })),
    ...caseStudies.map((caseStudy): UnifiedFeedEntry => ({
      id: `case-study-${caseStudy.id}`,
      href: `/case-studies/${caseStudy.slug}`,
      title: caseStudy.projectName,
      type: 'Case Study',
      date: caseStudy.createdAt,
      description: fdeDescriptions.caseStudy || lexicalToPlainText(caseStudy.impact).slice(0, 145),
      imageUrl: imageUrl(caseStudy.coverImage, personalThumbnails.caseStudy),
      placeholder: 'CS',
      tags: caseStudyTags(caseStudy),
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
