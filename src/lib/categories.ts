export const categoryNames = ['Learn AI', 'Coding', 'Design'] as const;

export type CategoryName = (typeof categoryNames)[number];

export const categorySlugs = {
	'Learn AI': 'learn-ai',
	Coding: 'coding',
	Design: 'design',
} as const satisfies Record<CategoryName, string>;

export function categoryPath(category: CategoryName) {
	return `/knowledge/${categorySlugs[category]}/` as const;
}
