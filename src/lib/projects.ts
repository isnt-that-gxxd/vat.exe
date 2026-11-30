import { getCollection } from 'astro:content';

export async function getPublishedProjects() {
	const projects = await getCollection('projects', ({ data }) => !data.draft);
	return projects.sort((a, b) =>
		Number(b.data.featured) - Number(a.data.featured) ||
		(b.data.launchedAt?.getTime() ?? 0) - (a.data.launchedAt?.getTime() ?? 0) ||
		a.id.localeCompare(b.id),
	);
}

export function projectPath(id: string) {
	return `/projects/${id}/` as const;
}
