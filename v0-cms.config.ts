import { z } from 'zod'
import { defineCollection, defineConfig, defaultSchema, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: 'Profile',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        headline: z.string(),
        summary: fields.textarea(),
        location: z.string(),
        email: fields.email(),
        linkedin: fields.url(),
        github: fields.url(),
      }),
    }),
    education: defineCollection({
      label: 'Education & Credentials',
      body: false,
      titleField: 'institution',
      schema: z.object({
        institution: z.string(),
        credential: z.string(),
        detail: z.string(),
        kind: z.enum(['education', 'certification']),
        order: z.number(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    skills: defineCollection({
      label: 'Skills',
      body: false,
      titleField: 'category',
      schema: z.object({
        category: z.string(),
        items: fields.tags(),
        order: z.number(),
        status: z.enum(['draft', 'published']).default('published'),
      }),
    }),
    projects: defineCollection({
      label: 'Projects',
      schema: defaultSchema.extend({
        order: z.number(),
        category: z.string(),
        stack: fields.tags(),
        href: fields.url().optional(),
        featured: z.boolean().default(false),
      }),
    }),
    experience: defineCollection({
      label: 'Experience',
      schema: defaultSchema.extend({
        role: z.string(),
        organization: z.string(),
        period: z.string(),
        order: z.number(),
      }),
    }),
  },
})
