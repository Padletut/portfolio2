export const contentFrameClassName = 'mx-auto w-full max-w-[var(--content-width)] px-4'

export const skipLinkClassName =
  'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-paper)] focus:px-4 focus:py-3 focus:text-[var(--color-ink)] focus:shadow-[var(--shadow-soft)]'

const interactiveFocusClassName =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.36)]'

export const solidButtonClassName =
  `font-heading inline-flex min-h-[3.25rem] items-center justify-center rounded-lg border-2 border-transparent bg-[var(--color-accent)] px-9 py-[0.8rem] text-[1.05rem] font-bold text-[var(--color-ink)] transition duration-200 hover:-translate-y-px hover:bg-[var(--color-accent-bright)] ${interactiveFocusClassName}`

export const heroButtonClassName =
  `font-heading inline-flex items-center justify-center rounded-lg border-2 border-transparent bg-[var(--color-accent)] px-12 py-[0.65rem] text-[1.08rem] font-black uppercase tracking-[0.04em] text-[var(--color-ink)] transition duration-200 hover:-translate-y-px hover:bg-[var(--color-accent-bright)] sm:px-14 sm:py-[0.72rem] sm:text-[1.14rem] ${interactiveFocusClassName}`

export const outlineButtonClassName =
  `font-heading inline-flex min-h-[3.25rem] items-center justify-center rounded-lg border-2 border-[var(--color-ink)] bg-transparent px-9 py-[0.8rem] text-[1.05rem] font-bold text-[var(--color-ink)] transition duration-200 hover:-translate-y-px hover:bg-[rgba(40,39,81,0.06)] ${interactiveFocusClassName}`

export const cardFocusClassName =
  'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.34)]'

export const sectionTitleClassName =
  'font-heading text-[2.8rem] font-black uppercase leading-[0.94] text-[var(--color-ink)] sm:text-[3.5rem] xl:text-[4.4rem]'