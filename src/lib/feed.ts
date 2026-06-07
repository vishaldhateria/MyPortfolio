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

const imageUrl = (value: unknown) =>
  value && typeof value === 'object' && 'url' in value && typeof value.url === 'string' ? value.url : null

const articleTags = (article: Article) => article.tags?.map((tag) => tag.tag).filter(Boolean) as string[] | undefined
const promptTags = (prompt: Prompt) => prompt.tags?.map((tag) => tag.tag).filter(Boolean) as string[] | undefined
const playbookTags = (playbook: Playbook) =>
  playbook.toolsUsed?.map((tool) => tool.tool).filter(Boolean) as string[] | undefined
const caseStudyTags = (caseStudy: CaseStudy) =>
  caseStudy.techStack?.map((tech) => tech.tech).filter(Boolean) as string[] | undefined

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
      description: getExcerpt(article.content, article.excerpt, 145),
      imageUrl: imageUrl(article.coverImage),
      placeholder: 'AI',
      tags: articleTags(article),
    })),
    ...playbooks.map((playbook): UnifiedFeedEntry => ({
      id: `playbook-${playbook.id}`,
      href: `/playbooks/${playbook.slug}`,
      title: playbook.title,
      type: 'Playbook',
      date: playbook.createdAt,
      description: lexicalToPlainText(playbook.problem).slice(0, 145),
      imageUrl: imageUrl(playbook.coverImage),
      placeholder: 'PB',
      tags: playbookTags(playbook),
    })),
    ...prompts.map((prompt): UnifiedFeedEntry => ({
      id: `prompt-${prompt.id}`,
      href: `/prompts/${prompt.slug}`,
      title: prompt.title,
      type: prompt.category || 'Prompt',
      date: prompt.createdAt,
      description: prompt.description || prompt.promptText.slice(0, 145),
      imageUrl: imageUrl(prompt.coverImage),
      placeholder: 'PR',
      tags: promptTags(prompt),
    })),
    ...templates.map((template): UnifiedFeedEntry => ({
      id: `template-${template.id}`,
      href: `/templates/${template.slug}`,
      title: template.title,
      type: 'Template',
      date: template.createdAt,
      description: template.description,
      imageUrl: imageUrl(template.coverImage),
      placeholder: 'TM',
    })),
    ...caseStudies.map((caseStudy): UnifiedFeedEntry => ({
      id: `case-study-${caseStudy.id}`,
      href: `/case-studies/${caseStudy.slug}`,
      title: caseStudy.projectName,
      type: 'Case Study',
      date: caseStudy.createdAt,
      description: lexicalToPlainText(caseStudy.impact).slice(0, 145),
      imageUrl: imageUrl(caseStudy.coverImage),
      placeholder: 'CS',
      tags: caseStudyTags(caseStudy),
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
