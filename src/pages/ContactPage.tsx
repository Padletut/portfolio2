import { useState, type FormEvent } from 'react'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { contactMethods } from '../data/siteContent'
import {
  cardFocusClassName,
  contentFrameClassName,
  skipLinkClassName,
  solidButtonClassName,
} from '../uiClassNames'

const panelClassName =
  'mx-auto w-full max-w-[52rem] rounded-[0.5rem] border border-[rgba(242,206,125,0.14)] bg-[rgba(17,16,55,0.58)] shadow-[0_20px_45px_rgba(10,10,40,0.22)] backdrop-blur-[18px]'

const detailItemClassName =
  'grid justify-items-center gap-3 rounded-[0.5rem] bg-[rgba(242,206,125,0.06)] px-5 py-6 text-center shadow-[inset_0_0_0_1px_rgba(242,206,125,0.04)]'

const detailLabelClassName =
  'max-w-[14ch] text-[0.96rem] uppercase tracking-[0.08em] text-[var(--color-accent-bright)] sm:text-[1.02rem]'

const detailValueClassName =
  'block max-w-[22ch] break-words text-[1.12rem] leading-[1.45] text-[var(--color-accent)] sm:text-[1.22rem] lg:text-[1.3rem]'

const detailLinkClassName =
  `${detailValueClassName} transition hover:underline hover:decoration-2 hover:underline-offset-[0.18em] ${cardFocusClassName}`

const heroTextStackClassName =
  'mx-auto grid w-full max-w-[46rem] justify-items-center gap-8 text-center sm:gap-9 lg:gap-10'

const formIntroStackClassName =
  'mx-auto mb-8 grid w-full max-w-[36rem] justify-items-center gap-4 text-center sm:mb-10 sm:gap-5'

export default function ContactPage() {
  const [statusMessage, setStatusMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim()
    const greeting = name
      ? `Thanks, ${name}. I will get back to you soon.`
      : 'Thanks. I will get back to you soon.'

    setStatusMessage(greeting)
    event.currentTarget.reset()
  }

  return (
    <div className="min-h-svh bg-[var(--color-paper)]">
      <a className={skipLinkClassName} href="#contact-main">
        Skip to main content
      </a>

      <div className="contact-hero-surface relative isolate overflow-hidden bg-[var(--color-surface)] bg-cover bg-top bg-no-repeat bg-fixed max-[900px]:bg-scroll">
        <div aria-hidden="true" className="hero-radial-overlay pointer-events-none absolute inset-0 -z-10" />

        <SiteHeader />

        <main id="contact-main" className="pb-20 sm:pb-28 lg:pb-36">
          <section
            className={`${contentFrameClassName} pb-10 pt-20 sm:pb-14 sm:pt-28 lg:pb-16 lg:pt-34`}
            aria-labelledby="contact-title"
          >
            <div className={heroTextStackClassName}>
              <h1
                id="contact-title"
                className="max-w-[11.5ch] text-balance font-display text-[2.45rem] font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--color-accent)] sm:max-w-[12ch] sm:text-[3.35rem] lg:max-w-[13ch] lg:text-[4.35rem] xl:text-[5rem]"
              >
                Let&apos;s Build Better Interfaces
              </h1>
              <p className="max-w-[34rem] text-[1.02rem] leading-[1.8] text-[var(--color-accent-bright)] sm:text-[1.15rem] lg:text-[1.3rem]">
                Reach out to explore how thoughtful frontend engineering can support your product goals.
              </p>
            </div>
          </section>

          <section className={`${contentFrameClassName} pb-8 sm:pb-10 lg:pb-12`} aria-labelledby="contact-details-title">
            <div className={`${panelClassName} p-5 sm:p-7 lg:p-8`}>
              <h2 id="contact-details-title" className="sr-only">
                Contact details
              </h2>
              <dl className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
                {contactMethods.map((method) => (
                  <div key={method.label} className={detailItemClassName}>
                    <dt className={detailLabelClassName}>{method.label}</dt>
                    <dd className="m-0">
                      {method.href ? (
                        <a className={detailLinkClassName} href={method.href}>
                          {method.value}
                        </a>
                      ) : (
                        <span className={detailValueClassName}>{method.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className={contentFrameClassName} aria-labelledby="contact-form-title">
            <div className={`${panelClassName} p-6 text-[var(--color-paper)] sm:p-8 lg:p-10`}>
              <div className={formIntroStackClassName}>
                <h2
                  id="contact-form-title"
                  className="max-w-[12ch] text-balance font-heading text-[2.05rem] font-normal leading-[1.05] text-[var(--color-accent)] sm:text-[2.55rem] lg:text-[3rem]"
                >
                  Stay Connected
                </h2>

                <p className="max-w-[31rem] text-[1rem] leading-[1.7] text-[var(--color-accent-bright)] sm:text-[1.08rem]">
                  Send a short message and I will get back to you with the next practical step.
                </p>
              </div>

              <form className="mx-auto grid w-full max-w-[46rem] gap-5 sm:gap-6" onSubmit={handleSubmit}>
                <div>
                  <label className="sr-only" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Name"
                    required
                    className="min-h-16 w-full rounded-xl border border-[rgba(242,206,125,0.16)] bg-[rgba(255,255,255,0.96)] px-5 text-[var(--color-ink)] placeholder:text-[rgba(40,39,81,0.46)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.36)]"
                  />
                </div>

                <div>
                  <label className="sr-only" htmlFor="email">
                    Email address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    required
                    className="min-h-16 w-full rounded-xl border border-[rgba(242,206,125,0.16)] bg-[rgba(255,255,255,0.96)] px-5 text-[var(--color-ink)] placeholder:text-[rgba(40,39,81,0.46)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(242,206,125,0.36)]"
                  />
                </div>

                <button type="submit" className={`${solidButtonClassName} mt-2 w-full`}>
                  Send
                </button>

                {statusMessage ? (
                  <p className="text-center font-semibold text-[var(--color-accent-bright)]" role="status">
                    {statusMessage}
                  </p>
                ) : null}
              </form>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}