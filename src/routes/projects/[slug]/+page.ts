import { error } from '@sveltejs/kit';
import { caseStudies, projects } from '#lib/content';

export function entries() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export function load({ params }: { params: { slug: string } }) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  const project = projects.find((item) => item.slug === params.slug);
  if (!study || !project) error(404, 'Project not found');
  return { study, project };
}
