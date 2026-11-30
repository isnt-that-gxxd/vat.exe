import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categoryNames, categorySlugs, type CategoryName } from './lib/categories';
import { seriesIds } from './lib/series';
import { normalizeTags } from './lib/tags';

const categorySchema = z.string().transform((value, context): CategoryName => {
	const category = categoryNames.find(
		(name) => categorySlugs[name] === value,
	);
	if (!category) {
		context.addIssue({ code: 'custom', message: `Invalid category: ${value}` });
		return z.NEVER;
	}
	return category;
});

const knowledge = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			date: z.coerce.date(),
			publishedAt: z.iso.datetime({ offset: true })
				.refine((value) => value.endsWith('+09:00'), 'Use the Korean time offset (+09:00).')
				.optional(),
			updatedDate: z.coerce.date().optional(),
			category: categorySchema,
			series: z.enum(seriesIds).optional(),
			seriesOrder: z.number().int().nonnegative().optional(),
			draft: z.boolean().default(false),
			thumbnail: image().optional(),
			thumbnailAlt: z.string().optional(),
			tags: z.array(z.string()).optional().transform(normalizeTags),
		}).refine(({ series, seriesOrder }) => (series === undefined) === (seriesOrder === undefined), {
			message: 'series and seriesOrder must be specified together.',
			path: ['seriesOrder'],
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: ({ image }) => z.object({
		title: z.string(),
		description: z.string(),
		launchedAt: z.coerce.date().optional(),
		status: z.literal('live'),
		techStack: z.array(z.string()),
		coverImage: image().optional(),
		links: z.object({
			site: z.url(),
			repository: z.url().optional(),
		}),
		relatedSeries: z.enum(seriesIds).optional(),
		featured: z.boolean().default(false),
		draft: z.boolean().default(false),
	}),
});

export const collections = { knowledge, projects };
