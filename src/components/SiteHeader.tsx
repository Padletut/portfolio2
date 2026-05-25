import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { contentFrameClassName } from '../uiClassNames'
import { BrandMark, CloseIcon, HamburgerIcon } from './Icons'

type NavigationLink = {
  to: string
  label: string
  end?: boolean
}

const navigationLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/contact', label: 'Contact' },
] satisfies NavigationLink[]

const navLinkBaseClassName =
  'font-heading relative text-base font-bold uppercase tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.34)] min-[901px]:pb-3 min-[901px]:text-[var(--color-accent)] min-[901px]:after:absolute min-[901px]:after:inset-x-0 min-[901px]:after:-bottom-[0.05rem] min-[901px]:after:h-[0.2rem] min-[901px]:after:origin-center min-[901px]:after:scale-x-0 min-[901px]:after:bg-[var(--color-accent)] min-[901px]:after:transition-transform min-[901px]:hover:after:scale-x-100 min-[901px]:focus-visible:after:scale-x-100 max-[900px]:flex max-[900px]:min-h-14 max-[900px]:w-full max-[900px]:items-center max-[900px]:rounded-xl max-[900px]:px-4 max-[900px]:py-3 max-[900px]:text-lg max-[900px]:text-[var(--color-accent-bright)] max-[900px]:bg-[rgba(242,206,125,0.06)] max-[900px]:hover:bg-[rgba(242,206,125,0.14)]'

const activeNavLinkClassName = `${navLinkBaseClassName} min-[901px]:after:scale-x-100 max-[900px]:bg-[var(--color-accent)] max-[900px]:text-[var(--color-ink)]`

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="relative z-30 py-5 max-[640px]:pt-4">
      <div className={`${contentFrameClassName} relative flex items-center justify-between gap-8`}>
        <Link
          to="/"
          className="inline-flex items-center gap-4 uppercase text-[var(--color-accent)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.34)] max-[640px]:gap-3"
          aria-label="Robert Nilsen home"
          onClick={() => setIsMenuOpen(false)}
        >
          <BrandMark className="h-auto w-[4.5rem] flex-none sm:w-[5rem] xl:w-[6rem]" />
          <span className="grid gap-[0.1rem] leading-[0.92] tracking-[0.34em] max-[640px]:tracking-[0.24em]">
            <span className="font-heading text-[0.82rem] font-black sm:text-[0.9rem] xl:text-base">
              Robert
            </span>
            <span className="font-accent text-[0.74rem] sm:text-[0.82rem] xl:text-[0.9rem]">
              Nilsen
            </span>
          </span>
        </Link>

        <button
          type="button"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-transparent bg-[var(--color-accent)] text-[var(--color-ink)] transition duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.36)] min-[901px]:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? (
            <CloseIcon width="1rem" height="1rem" />
          ) : (
            <HamburgerIcon width="1rem" height="1rem" />
          )}
        </button>

        {isMenuOpen ? (
          <button
            type="button"
            className="fixed inset-0 z-10 bg-[rgba(17,16,55,0.35)] min-[901px]:hidden"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
          />
        ) : null}

        <nav
          id="primary-navigation"
          className={`min-[901px]:block ${
            isMenuOpen
              ? 'max-[900px]:visible max-[900px]:translate-y-0 max-[900px]:opacity-100'
              : 'max-[900px]:invisible max-[900px]:-translate-y-2 max-[900px]:opacity-0'
          } max-[900px]:absolute max-[900px]:left-0 max-[900px]:right-0 max-[900px]:top-full max-[900px]:z-20 max-[900px]:mt-3 max-[900px]:rounded-2xl max-[900px]:bg-[rgba(17,16,55,0.98)] max-[900px]:p-3 max-[900px]:shadow-[0_20px_45px_rgba(10,10,40,0.28)] max-[900px]:transition-all`}
          aria-label="Primary"
        >
          <ul className="flex list-none items-center gap-8 max-[900px]:w-full max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-2">
            {navigationLinks.map((link) => (
              <li key={link.to} className="max-[900px]:w-full">
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    isActive ? activeNavLinkClassName : navLinkBaseClassName
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}