import { notFound } from 'next/navigation';
import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { projects } from '@/lib/data';
import { getAllProjects } from '@/lib/get-all-projects';
import Link from 'next/link';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

async function findProject(slug: string) {
  const allProjects = await getAllProjects();
  return (
    allProjects.find((p) => p.slug === slug) ??
    projects.find((p) => p.slug === slug)
  );
}

export async function generateStaticParams() {
  const allProjects = await getAllProjects();
  const slugs = new Set([
    ...projects.map((project) => project.slug),
    ...allProjects.map((project) => project.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await findProject(params.slug);

  if (!project) {
    notFound();
  }

  const gallery = [
    ...(project.images && project.images.length > 0
      ? project.images
      : project.image
        ? [project.image]
        : []),
    ...(project.screenshots ?? []),
    ...(project.gallery ?? []),
  ].filter((src, index, all) => src && all.indexOf(src) === index);

  return (
    <>
      <Section id="top" variant="default" className="pt-32">
        <Container>
          <Link
            href="/projects"
            className="accent-link mb-8 inline-flex items-center gap-2 text-sm uppercase tracking-wider"
            data-cursor-hover
          >
            ← Back to Projects
          </Link>

          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="mb-4 flex items-start gap-3 text-4xl font-bold sm:text-5xl md:text-6xl">
                <span className="accent-square mt-[0.55em] h-2.5 w-2.5" aria-hidden />
                {project.title}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                {project.description}
              </p>
              <div className="text-sm text-gray-500 dark:text-gray-500">
                <p>{project.client}</p>
                <p>{project.date}</p>
              </div>
            </div>

            {gallery.length > 0 && (
              <div className="mb-12 space-y-4">
                {gallery.map((src, index) => (
                  <div
                    key={src}
                    className="overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900"
                  >
                    <img
                      src={src}
                      alt={
                        index === 0
                          ? project.title
                          : `${project.title} photo ${index + 1}`
                      }
                      className="h-auto w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </Container>
      </Section>
    </>
  );
}
