'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/lib/i18n/config';
import type { Messages } from '@/lib/i18n/messages';
import { cn } from '@/lib/utils/cn';
import type { Project, ProjectCategory } from '@/types/studio';
import { Badge, Button, Text } from '@/components/ui';

const CATEGORIES: Array<'all' | ProjectCategory> = [
  'all',
  'villa',
  'residential',
  'interior',
  'commercial',
  'renovation',
];

export interface ProjectGalleryProps {
  locale: Locale;
  messages: Messages;
  projects: Project[];
}

export function ProjectGallery({
  locale,
  messages,
  projects,
}: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const publishedProjects = useMemo(
    () => projects.filter((project) => project.isPublished),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return publishedProjects;
    return publishedProjects.filter((project) => project.category === activeCategory);
  }, [activeCategory, publishedProjects]);

  const getCategoryLabel = (cat: 'all' | ProjectCategory) => {
    if (cat === 'all') return messages.projects.filterAll;
    return messages.projects.categories[cat] ?? cat;
  };

  return (
    <div>
      {/* Category Filters */}
      <div
        role="group"
        aria-label={messages.projects.metaCategory}
        className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-6"
      >
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'rounded-subtle border px-4 py-2 font-sans text-body-sm transition-colors duration-200',
                isSelected
                  ? 'border-ink-primary bg-ink-primary text-surface'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:border-ink-primary/40 hover:text-ink-primary'
              )}
            >
              {getCategoryLabel(category)}
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 ? (
        <div
          role="status"
          className="mt-12 rounded-subtle border border-border-subtle bg-surface px-8 py-16 text-center"
        >
          <h2 className="font-serif text-display-sm text-ink-primary">
            {messages.projects.emptyTitle}
          </h2>
          <Text size="sm" tone="secondary" className="mx-auto mt-3 max-w-md">
            {messages.projects.emptyBody}
          </Text>
          <div className="mt-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setActiveCategory('all')}
            >
              {messages.projects.resetFilter}
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article key={project.id}>
              <Link
                href={`/${locale}/projects/${project.slug}`}
                className="group block focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-subtle border border-border-subtle bg-surface">
                  {project.coverImage ? (
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-canvas text-caption text-ink-secondary">
                      {project.title}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Text as="span" size="caption" tone="secondary">
                        {getCategoryLabel(project.category)}
                      </Text>
                      {project.isDemo && (
                        <Badge tone="neutral">{messages.projects.demoTag}</Badge>
                      )}
                    </div>
                    <h2 className="mt-1.5 font-serif text-display-sm text-ink-primary transition-colors group-hover:text-ink-secondary">
                      {project.title}
                    </h2>
                    {(project.location || project.year) && (
                      <Text size="sm" tone="secondary" className="mt-1">
                        {[project.location, project.year].filter(Boolean).join(' — ')}
                      </Text>
                    )}
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-ink-secondary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
