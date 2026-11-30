import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects as DEFAULT_PROJECTS } from '@/lib/constants';
import CaseStudyClient from './CaseStudyClient';
import Script from 'next/script';

export async function generateStaticParams() {
  return DEFAULT_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

async function getProject(slug: string) {
  return DEFAULT_PROJECTS.find((p: any) => p.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Yashveer Singh',
    };
  }

  const title = `${project.title} — Case Study & Architecture | Yashveer Singh`;
  const description = `${project.subtitle}. ${project.description || project.outcome}`;
  const url = `https://yashveersingh.xyz/projects/${project.slug}`;

  return {
    title,
    description,
    keywords: [
      project.title,
      `${project.title} Case Study`,
      'Yashveer Singh Project',
      ...(project.tags || []),
      'Full-Stack Case Study',
      'Software Architecture',
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      images: [
        {
          url: project.images?.[0] || '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${project.title} by Yashveer Singh`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.images?.[0] || '/og-image.png'],
    },
  };
}

export default async function ProjectCaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project || !project.caseStudy) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${project.title} — ${project.subtitle}`,
    description: project.caseStudy.overview || project.description,
    author: {
      '@type': 'Person',
      name: 'Yashveer Singh',
      url: 'https://yashveersingh.xyz',
    },
    url: `https://yashveersingh.xyz/projects/${project.slug}`,
    keywords: project.tags?.join(', '),
    about: {
      '@type': 'SoftwareApplication',
      name: project.title,
      applicationCategory: 'WebApplication',
      operatingSystem: 'All',
      author: {
        '@type': 'Person',
        name: 'Yashveer Singh',
      },
    },
  };

  return (
    <>
      <Script
        id={`project-schema-${project.slug}`}
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CaseStudyClient project={project} />
    </>
  );
}
