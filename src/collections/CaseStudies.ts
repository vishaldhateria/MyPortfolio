import type { CollectionConfig } from 'payload'
import { createSlugHook } from './slugify'

export const CaseStudies: CollectionConfig = {
  slug: 'case-studies',
  admin: {
    useAsTitle: 'projectName',
    defaultColumns: ['projectName', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return { status: { equals: 'published' } }
    },
  },
  fields: [
    {
      name: 'projectName',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [createSlugHook('projectName')],
      },
      admin: { position: 'sidebar' },
    },
    {
      name: 'problem',
      type: 'richText',
    },
    {
      name: 'solution',
      type: 'richText',
    },
    {
      name: 'techStack',
      type: 'array',
      fields: [
        { name: 'tech', type: 'text' },
      ],
    },
    {
      name: 'impact',
      type: 'richText',
    },
    {
      name: 'screenshots',
      type: 'array',
      fields: [
        {
          name: 'screenshot',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      admin: { position: 'sidebar' },
    },
  ],
}