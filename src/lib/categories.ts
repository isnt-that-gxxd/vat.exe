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

export const categoryCaptions = {
	'Learn AI': 'AI와 친해지기 위해 공부합니다.',
	Coding: '개발과 관련된 지식들을 쌓습니다.',
	Design: '사실 본업입니다.',
} satisfies Record<CategoryName, string>;
