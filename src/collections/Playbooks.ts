import type { CollectionConfig } from 'payload'
import { createSlugHook } from './slugify'

export const Playbooks: CollectionConfig = {
  slug: 'playbooks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true
      return { status: { equals: 'published' } }
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      hooks: {
        beforeValidate: [createSlugHook('title')],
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
      name: 'steps',
      type: 'array',
      fields: [
        {
          name: 'step',
          type: 'text',
        },
      ],
    },
    {
      name: 'toolsUsed',
      type: 'array',
      fields: [
        {
          name: 'tool',
          type: 'text',
        },
      ],
    },
    {
      name: 'examplePrompt',
      type: 'textarea',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'diagramImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'resourceLink',
      type: 'text',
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