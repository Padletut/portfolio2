import type { ProjectItem } from '../data/siteContent'
import {
  outlineButtonClassName,
  solidButtonClassName,
} from '../uiClassNames'

type ProjectCardProps = {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-[1.5rem] bg-[rgba(255,250,240,0.78)] shadow-[0_18px_45px_rgba(40,39,81,0.12)] backdrop-blur-[16px]">
      <div className="aspect-[16/9] overflow-hidden bg-[rgba(40,39,81,0.08)]">
        <img
          className="h-full w-full object-cover object-top"
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col gap-6 p-6">
        <header className="flex flex-1 flex-col gap-4">
          <h3 className="font-heading text-[1.4rem] font-bold leading-tight text-[var(--color-ink)] md:text-[1.6rem] lg:text-[1.8rem]">
            {project.title}
          </h3>
          <p className="text-base leading-[1.65] text-[var(--color-muted)]">
            {project.description}
          </p>
        </header>

        <footer className="mt-auto flex flex-wrap gap-3.5">
          <a
            className={outlineButtonClassName}
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub Repo
          </a>

          {project.liveUrl ? (
            <a
              className={solidButtonClassName}
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live Site
            </a>
          ) : null}
        </footer>
      </div>
    </article>
  )
}