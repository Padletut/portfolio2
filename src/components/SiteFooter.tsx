import { footerSocialLinks } from '../data/siteContent'
import { cardFocusClassName, contentFrameClassName } from '../uiClassNames'
import { SocialIcon } from './Icons'

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-surface-soft)] py-6 text-[var(--color-accent)]">
      <div
        className={`${contentFrameClassName} flex items-center justify-between gap-6 max-[900px]:flex-col max-[900px]:justify-center max-[900px]:text-center`}
      >
        <p className="font-display text-xl">&copy; All Rights Reserved.</p>

        <nav aria-label="Social profiles">
          <ul className="flex list-none items-center gap-4">
            {footerSocialLinks.map((link) => (
              <li key={link.label}>
                <a
                  className={`grid h-11 w-11 place-items-center rounded-full transition duration-200 hover:bg-[rgba(242,206,125,0.12)] ${cardFocusClassName}`}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                >
                  <SocialIcon platform={link.icon} className="h-[1.4rem] w-[1.4rem]" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}