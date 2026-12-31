import { getCollection } from 'astro:content';

export const github = 'https://github.com/JasimrazaMomin';
export const linkedin = 'https://www.linkedin.com/in/jasimraza-momin/';
export const description = 'Jasimraza Momin’s engineering portfolio. Product engineering, systems, and machine learning research.';

const email = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? 'jasimraza@hotmail.com').trim();
export const contactEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? email : undefined;

export function withBase(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
}

export function researchOverviewPath(id: string) {
  return withBase(`/research/${id}/`);
}

export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  return projects.sort((first, second) => first.data.order - second.data.order);
}

export async function getResearchProjects() {
  const [projects, notes] = await Promise.all([getProjects(), getCollection('research')]);
  const notesById = new Map(notes.map((note) => [note.id, note]));
  return projects.flatMap((project) => {
    const overview = notesById.get(project.id);
    return project.data.category === 'research' && overview ? [{ project, overview }] : [];
  });
}
