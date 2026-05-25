import type { ComponentPropsWithoutRef } from 'react'

type IconProps = ComponentPropsWithoutRef<'svg'>

type SocialIconName = 'facebook' | 'instagram' | 'linkedin' | 'x'
type StrengthIconName = 'monitor' | 'code' | 'spark'

function BaseIcon({ children, viewBox, ...props }: IconProps) {
  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function BrandMark(props: IconProps) {
  return (
    <BaseIcon viewBox="0 0 70 64" {...props}>
      <path d="M8 2h54v17L38 62 8 45V2Zm8 8v8l23 14v-8L16 10Zm0 16v8l23 14v-8L16 26Zm24-16 14 8v-8L40 2v8Z" />
    </BaseIcon>
  )
}

export function HamburgerIcon(props: IconProps) {
  return (
    <BaseIcon viewBox="0 0 16 16" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1 4.5C1 4.22386 1.26117 4 1.58333 4H14.4167C14.7388 4 15 4.22386 15 4.5C15 4.77614 14.7388 5 14.4167 5H1.58333C1.26117 5 1 4.77614 1 4.5ZM1 8C1 7.72386 1.26117 7.5 1.58333 7.5H14.4167C14.7388 7.5 15 7.72386 15 8C15 8.27614 14.7388 8.5 14.4167 8.5H1.58333C1.26117 8.5 1 8.27614 1 8ZM1 11.5C1 11.2239 1.26117 11 1.58333 11H14.4167C14.7388 11 15 11.2239 15 11.5C15 11.7761 14.7388 12 14.4167 12H1.58333C1.26117 12 1 11.7761 1 11.5Z"
      />
    </BaseIcon>
  )
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon viewBox="0 0 24 24" {...props}>
      <path d="M6.72 5.31 12 10.59l5.28-5.28 1.41 1.41L13.41 12l5.28 5.28-1.41 1.41L12 13.41l-5.28 5.28-1.41-1.41L10.59 12 5.31 6.72l1.41-1.41Z" />
    </BaseIcon>
  )
}

export function SocialIcon({ platform, ...props }: IconProps & { platform: SocialIconName }) {
  switch (platform) {
    case 'facebook':
      return (
        <BaseIcon viewBox="0 0 16 16" {...props}>
          <path d="M6.2965 3.7118v1.9264H5V8h1.2965v7H8.96V8h1.7883s.1669-1.134.2517-2.3702H8.9704V4.0184c0-.2408.2909-.56.5779-.56H11V1H9.0265c-2.7952 0-2.73 2.359-2.73 2.7118Z" />
        </BaseIcon>
      )
    case 'instagram':
      return (
        <BaseIcon viewBox="0 0 16 16" {...props}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M7.7163 2c-1.6296 0-1.8336.0072-2.4732.036-.4978.01-.9904.104-1.4568.2784a2.9448 2.9448 0 0 0-1.0632.6924A2.9448 2.9448 0 0 0 2.0307 4.07a4.4126 4.4126 0 0 0-.2784 1.4568c-.0288.6396-.036.8436-.036 2.4732s.0072 1.8336.036 2.4732c.01.4978.104.9904.2784 1.4568a2.945 2.945 0 0 0 .6924 1.0632 2.945 2.945 0 0 0 1.0632.6924c.4664.1743.959.2685 1.4568.2784.6396.0288.84.036 2.4732.036s1.8336-.0072 2.4732-.036a4.4124 4.4124 0 0 0 1.4568-.2784 3.0688 3.0688 0 0 0 1.7556-1.7556 4.4124 4.4124 0 0 0 .2784-1.4568c.0288-.6396.036-.84.036-2.4732s-.0072-1.8336-.036-2.4732a4.4123 4.4123 0 0 0-.2784-1.4568 2.945 2.945 0 0 0-.6924-1.0632 2.945 2.945 0 0 0-1.0632-.6924 4.4126 4.4126 0 0 0-1.4568-.2784C9.5499 2.0072 9.3459 2 7.7163 2Zm0 2.9184a3.0816 3.0816 0 1 0 0 6.1632 3.0816 3.0816 0 0 0 0-6.1632Zm0 5.082A2.0004 2.0004 0 1 1 9.7167 8a2.0016 2.0016 0 0 1-2.0004 2.0004Zm3.9228-5.2032a.72.72 0 1 1-1.44 0 .72.72 0 0 1 1.44 0Z"
          />
        </BaseIcon>
      )
    case 'linkedin':
      return (
        <BaseIcon viewBox="0 0 24 24" {...props}>
          <path d="M5.5 8.5a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5ZM4 10h3v10H4V10Zm5 0h2.87v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59V20h-3v-4.96c0-1.18-.02-2.71-1.65-2.71-1.65 0-1.9 1.29-1.9 2.62V20H9V10Z" />
        </BaseIcon>
      )
    case 'x':
      return (
        <BaseIcon viewBox="0 0 16 16" {...props}>
          <path d="M12.1655 1H14.5349L9.35972 6.93021L15.4483 15H10.6815L6.94786 10.1048L2.67545 15H0.305103L5.84041 8.65655L0 1H4.88841L8.2629 5.47324L12.1655 1ZM11.3352 13.5788H12.6483L4.17393 2.3469H2.76621L11.3352 13.5788Z" />
        </BaseIcon>
      )
  }
}

export function StrengthIcon({ name, ...props }: IconProps & { name: StrengthIconName }) {
  switch (name) {
    case 'monitor':
      return (
        <BaseIcon viewBox="0 0 48 48" {...props}>
          <path d="M8 10a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H25v4h6v4H17v-4h6v-4H12a4 4 0 0 1-4-4V10Zm4 0v16h24V10H12Z" />
        </BaseIcon>
      )
    case 'code':
      return (
        <BaseIcon viewBox="0 0 48 48" {...props}>
          <path d="M18.41 15.41 9.83 24l8.58 8.59L15.59 35.4 4.17 24l11.42-11.41 2.82 2.82Zm11.18 0 2.82-2.82L43.83 24 32.41 35.4l-2.82-2.81L38.17 24l-8.58-8.59ZM27.63 8.66l3.87 1.03-11.13 28.7-3.87-1.03 11.13-28.7Z" />
        </BaseIcon>
      )
    case 'spark':
      return (
        <BaseIcon viewBox="0 0 48 48" {...props}>
          <path d="M24 4c6.1 0 11 4.9 11 11 0 3.6-1.74 6.8-4.42 8.81-.99.74-1.58 1.89-1.58 3.13V29h-10v-2.06c0-1.24-.58-2.39-1.58-3.13A10.97 10.97 0 0 1 13 15c0-6.1 4.9-11 11-11Zm-5 28h10v3H19v-3Zm1 6h8v3h-8v-3Zm4-30a7 7 0 0 0-7 7c0 2.27 1.08 4.28 2.75 5.56 1.71 1.31 2.82 3.25 3.12 5.44h2.26c.3-2.19 1.41-4.13 3.12-5.44A6.96 6.96 0 0 0 31 15a7 7 0 0 0-7-7Zm-11 7H9v-2h4v2Zm30 0h-4v-2h4v2ZM13.05 8.46l-2.83-2.83 1.42-1.42 2.83 2.83-1.42 1.42Zm21.9 0-1.42-1.42 2.83-2.83 1.42 1.42-2.83 2.83Z" />
        </BaseIcon>
      )
  }
}