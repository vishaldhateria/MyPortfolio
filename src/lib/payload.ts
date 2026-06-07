import { getPayload } from 'payload'
import configPromise from '../../payload.config'
import type { Article, Playbook, Prompt, Template, CaseStudy } from '../../payload-types'
export { lexicalToPlainText, getExcerpt } from './rich-text'

export async function getPayloadInstance() {
  return getPayload({ config: await configPromise })
}

// ─── Collection Fetch Functions ──────────────────────────────────────────────

/**
 * Fetch all published articles, newest first.
 */
export async function getPublishedArticles(depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'articles',
    depth,
    where: {
      status: { equals: 'published' },
    },
    sort: '-createdAt',
  })
  return result.docs as Article[]
}

/**
 * Fetch a single article by its slug.
 */
export async function getArticleBySlug(slug: string, depth = 2) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'articles',
    depth,
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    limit: 1,
  })
  return (result.docs[0] as Article) || null
}

/**
 * Fetch all published playbooks, newest first.
 */
export async function getPublishedPlaybooks(depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'playbooks',
    depth,
    where: {
      status: { equals: 'published' },
    },
    sort: '-createdAt',
  })
  return result.docs as Playbook[]
}

/**
 * Fetch a single playbook by its slug.
 */
export async function getPlaybookBySlug(slug: string, depth = 2) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'playbooks',
    depth,
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    limit: 1,
  })
  return (result.docs[0] as Playbook) || null
}

/**
 * Fetch all published prompts, newest first.
 */
export async function getPublishedPrompts(depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'prompts',
    depth,
    where: {
      status: { equals: 'published' },
    },
    sort: '-createdAt',
  })
  return result.docs as Prompt[]
}

/**
 * Fetch a single prompt by its slug.
 */
export async function getPromptBySlug(slug: string, depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'prompts',
    depth,
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    limit: 1,
  })
  return (result.docs[0] as Prompt) || null
}

/**
 * Fetch all published templates, newest first.
 */
export async function getPublishedTemplates(depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'templates',
    depth,
    where: {
      status: { equals: 'published' },
    },
    sort: '-createdAt',
  })
  return result.docs as Template[]
}

/**
 * Fetch a single template by its slug.
 */
export async function getTemplateBySlug(slug: string, depth = 2) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'templates',
    depth,
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    limit: 1,
  })
  return (result.docs[0] as Template) || null
}

/**
 * Fetch all published case studies, newest first.
 */
export async function getPublishedCaseStudies(depth = 1) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'case-studies',
    depth,
    where: {
      status: { equals: 'published' },
    },
    sort: '-createdAt',
  })
  return result.docs as CaseStudy[]
}

/**
 * Fetch a single case study by its slug.
 */
export async function getCaseStudyBySlug(slug: string, depth = 2) {
  const payload = await getPayloadInstance()
  const result = await payload.find({
    collection: 'case-studies',
    depth,
    where: {
      slug: { equals: slug },
      status: { equals: 'published' },
    },
    limit: 1,
  })
  return (result.docs[0] as CaseStudy) || null
}