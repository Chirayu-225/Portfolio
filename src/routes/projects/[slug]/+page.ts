import { error } from '@sveltejs/kit';
import { caseStudies, projects } from '#lib/content';

export function entries() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function load({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) error(404, 'Project not found');
  const project = projects.find((item) => item.slug === params.slug);
  const title = study.title ?? project?.name;
  if (!title) error(404, 'Project not found');
  return {
    study,
    title,
    description: study.description ?? project?.outcome,
    proof: study.proof ?? project?.proof ?? [],
    github: study.github ?? project?.links.find((link) => link.label === 'GitHub')?.href
  };
}
