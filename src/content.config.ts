import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// Homepage collection schema
const homepageCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/homepage" }),
  schema: z.object({
    banner: z
      .object({
        title: z.string().optional(),
        content: z.string().optional(),
        image: z.string().optional(),
        button: z
          .object({
            label: z.string(),
            link: z.string().default("/contact"),
            enable: z.boolean().default(true),
          })
          .optional(),
      })
      .optional(),
    feature: z.object({
      title: z.string(),
      features: z.array(
        z.object({
          name: z.string(),
          icon: z.string().optional(),
          content: z.string().optional(),
          // blog post id; the "Les mer" link shows only once that post is published
          post: z.string().optional(),
        }),
      ),
    }),
    services: z
      .array(
        z.object({
          title: z.string().optional(),
          content: z.string().optional(),
          images: z.array(z.string()).optional(),
          button: z
            .object({
              label: z.string(),
              link: z.string().default("/contact"),
              enable: z.boolean().default(true),
            })
            .optional(),
        }),
      )
      .optional(),
    workflow: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: z.string(),
      })
      .optional(),
    call_to_action: z
      .object({
        title: z.string().optional(),
        content: z.string().optional(),
        image: z.string(),
        button: z
          .object({
            label: z.string(),
            link: z.string().default("/contact"),
            enable: z.boolean().default(true),
          })
          .optional(),
      })
      .optional(),
  }),
});



// FAQ collection schema
const faqCollection = defineCollection({
  loader: glob({ pattern: "**/-*.{md,mdx}", base: "src/content/faq" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    draft: z.boolean(),
    faqs: z.array(
      z.object({
        title: z.string(),
        answer: z.string(),
      }),
    ),
  }),
});

// Blog collection schema
const blogCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/blogg" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    date: z.coerce.date().optional(),
    image: z.string().optional(),
    authors: z.array(z.string()).default(() => ["admin"]),
    categories: z.array(z.string()).default(() => ["others"]),
    tags: z.array(z.string()).default(() => ["others"]),
    draft: z.boolean().optional(),
  }),
});

// Pages collection schema
const pagesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "src/content/pages" }),
  schema: z.object({
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

// People collection schema: one file per person, body = short bio
const folkCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "src/content/folk" }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    photo: z.string(),
    email: z.string(),
    order: z.number().default(0),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    technologies: z
      .object({
        favorites: z.array(z.string()).default([]),
        work: z.array(z.string()).default([]),
        learning: z.array(z.string()).default([]),
      })
      .default({ favorites: [], work: [], learning: [] }),
    projects: z
      .array(
        z.object({
          customer: z.string(),
          role: z.string().optional(),
          years: z.string().optional(),
          description: z.string(),
          tech: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    references: z
      .array(
        z.object({
          quote: z.string(),
          name: z.string(),
          role: z.string(),
          company: z.string().optional(),
        }),
      )
      .default([]),
    certifications: z
      .array(z.object({ name: z.string(), year: z.number(), url: z.string().optional() }))
      .default([]),
    education: z
      .array(z.object({ degree: z.string(), school: z.string(), years: z.string() }))
      .default([]),
    interests: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
  }),
});

// Export collections
export const collections = {
  homepage: homepageCollection,
  blogg: blogCollection,
  pages: pagesCollection,
  folk: folkCollection,

  faq: faqCollection,
};
