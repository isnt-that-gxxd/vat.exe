export const seriesDetails = {
	'ai-basics': { title: 'AI 기초', description: 'AI 개념과 작동 원리를 다루는 학습 시리즈' },
	'blog-development': { title: '블로그 제작일지', description: '통 속의 뇌의 개발 과정과 문제 해결 기록' },
} as const;

export type SeriesId = keyof typeof seriesDetails;
export const seriesIds = Object.keys(seriesDetails) as SeriesId[];
