import { Link } from 'react-router-dom'
import aboutProfile from '../assets/about-profile.png'
import { SocialIcon, StrengthIcon } from '../components/Icons'
import { ProjectCard } from '../components/ProjectCard'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import {
  aboutSummary,
  projects,
  socialLinks,
  strengths,
} from '../data/siteContent'
import {
  cardFocusClassName,
  contentFrameClassName,
  heroButtonClassName,
  sectionTitleClassName,
  skipLinkClassName,
} from '../uiClassNames'

export default function PortfolioPage() {
  return (
    <div className="min-h-svh bg-[var(--color-paper)]">
      <a className={skipLinkClassName} href="#portfolio-main">
        Skip to main content
      </a>

      <main id="portfolio-main">
        <div className="portfolio-hero-surface relative isolate overflow-hidden bg-[var(--color-surface)] bg-cover bg-top bg-no-repeat bg-fixed max-[900px]:bg-scroll">
          <div aria-hidden="true" className="hero-radial-overlay pointer-events-none absolute inset-0 -z-10" />

          <SiteHeader />

          <section
            className={`${contentFrameClassName} grid min-h-[24rem] place-items-center gap-6 py-6 text-center sm:py-8 lg:min-h-[36rem]`}
            aria-labelledby="portfolio-title"
          >
            <div className="grid justify-items-center gap-6">
              <p className="text-[1.15rem] uppercase tracking-[0.12em] text-[var(--color-accent-bright)] sm:text-[1.35rem] lg:text-[1.55rem]">
                Frontend Developer
              </p>
              <h1
                id="portfolio-title"
                className="font-display text-[3.25rem] font-extrabold uppercase leading-none tracking-[0.1em] text-[var(--color-paper)] sm:text-[4.75rem] sm:tracking-[0.14em] xl:text-[6.25rem] xl:tracking-[0.17em]"
              >
                Robert Nilsen
              </h1>
              <Link to="/contact" className={`${heroButtonClassName} w-full max-w-[20rem] sm:w-auto`}>
                CONTACT ME
              </Link>
            </div>
          </section>

          <section className={`${contentFrameClassName} pb-12 sm:pb-16`} aria-labelledby="social-title">
            <h2 id="social-title" className="sr-only">
              Social profiles
            </h2>

            <ul className="grid list-none gap-6 min-[901px]:flex min-[901px]:items-center min-[901px]:justify-between min-[901px]:gap-8">
              {socialLinks.map((link) => (
                <li key={link.label} className="max-[900px]:w-full min-[901px]:flex-none">
                  <a
                    className={`inline-flex items-center gap-5 p-4 text-[var(--color-accent-bright)] transition duration-200 max-[900px]:w-full max-[640px]:justify-start ${cardFocusClassName}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="grid h-16 w-16 flex-none place-items-center">
                      <SocialIcon platform={link.icon} className="h-full w-full" />
                    </span>
                    <span className="grid gap-[0.15rem] text-left">
                      <span className="font-display text-[1.35rem] font-bold sm:text-[1.5rem] lg:text-[1.6rem]">
                        {link.label}
                      </span>
                      <span className="font-accent text-[1.15rem] sm:text-[1.35rem]">
                        {link.handle}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="overflow-hidden bg-[var(--color-accent)]" aria-labelledby="about-title">
          <div className={`${contentFrameClassName} grid min-[901px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]`}>
            <div className="max-[900px]:-mx-4 max-[900px]:w-[calc(100%+2rem)] min-[901px]:-ml-[var(--page-side-padding)] min-[901px]:w-[calc(100%+var(--page-side-padding))]">
              <img
                className="h-full w-full object-cover"
                src={aboutProfile}
                alt="Robert Nilsen smiling with arms crossed"
              />
            </div>

            <div className="flex items-center bg-[var(--color-accent)] max-[900px]:-mx-4 max-[900px]:w-[calc(100%+2rem)] pl-6 pr-6 py-12 max-[900px]:pl-8 max-[900px]:pr-8 sm:py-14 min-[901px]:-mr-[var(--page-side-padding)] min-[901px]:w-[calc(100%+var(--page-side-padding))] min-[901px]:py-24 min-[901px]:pl-12 min-[901px]:pr-[var(--page-side-padding)] xl:pl-16">
              <div className="ml-auto grid w-full max-w-[34rem] gap-8 min-[901px]:gap-10">
                <h2 id="about-title" className={sectionTitleClassName}>
                  About Me
                </h2>
                <div className="grid gap-6 min-[901px]:gap-8">
                  {aboutSummary.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[36rem] text-[1.15rem] leading-[1.7] text-[var(--color-ink)] sm:text-[1.35rem] lg:text-[1.5rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-surface-soft)] py-16 sm:py-20 lg:py-24" aria-labelledby="strengths-title">
          <div className={contentFrameClassName}>
            <h2 id="strengths-title" className="sr-only">
              Core strengths
            </h2>
            <ul className="grid list-none gap-10 sm:gap-12 min-[1120px]:flex min-[1120px]:items-start min-[1120px]:justify-between min-[1120px]:gap-0">
              {strengths.map((strength) => (
                <li
                  key={strength.title}
                  className="mx-auto grid w-full max-w-[24rem] gap-6 justify-items-center text-center min-[1120px]:mx-0 min-[1120px]:max-w-none min-[1120px]:flex-none min-[1120px]:basis-[20rem] xl:basis-[21rem]"
                >
                  <StrengthIcon name={strength.icon} className="h-13 w-13 text-[var(--color-accent)]" />
                  <h3 className="max-w-[12ch] text-balance font-heading text-[1.85rem] font-bold leading-[1.05] text-[var(--color-accent)] sm:text-[2.2rem] xl:text-[2.65rem] min-[1120px]:max-w-[14ch]">
                    {strength.title}
                  </h3>
                  <p className="max-w-[28ch] text-[1.05rem] leading-[1.75] text-[var(--color-accent)] sm:text-[1.2rem] xl:text-[1.32rem] min-[1120px]:max-w-[32ch]">
                    {strength.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[var(--color-accent)] py-16 sm:py-20 lg:py-24" aria-labelledby="projects-title">
          <div className={`${contentFrameClassName} grid gap-12`}>
            <div className="grid max-w-[48rem] gap-8 sm:gap-10">
              <h2 id="projects-title" className={sectionTitleClassName}>
                Projects
              </h2>
              <p className="max-w-[42rem] text-[1.15rem] leading-[1.7] text-[var(--color-ink)] sm:text-[1.35rem] lg:text-[1.5rem]">
                A selection of frontend projects built with emphasis on accessible UI,
                structured state, and maintainable React architecture.
              </p>
            </div>

            <ul className="grid list-none items-stretch gap-8 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))] lg:gap-10">
              {projects.map((project) => (
                <li key={project.title} className="flex">
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}