import javascriptFrameworksScreenshot from '../assets/screenshot_JavaScript_Frameworks_CA.png'
import projectExamScreenshot from '../assets/screenshot_Project_Exam_2.png'
import semesterProjectScreenshot from '../assets/screenshot_Semester_Project_2.png'

type SocialLink = {
  label: string
  handle: string
  href: string
  icon: 'facebook' | 'instagram' | 'linkedin'
}

type FooterSocialLink = {
  label: string
  href: string
  icon: 'facebook' | 'instagram' | 'x'
}

type Strength = {
  title: string
  description: string
  icon: 'monitor' | 'code' | 'spark'
}

export type ProjectItem = {
  title: string
  description: string
  image: string
  imageAlt: string
  githubUrl: string
  liveUrl?: string
}

type ContactMethod = {
  label: string
  value: string
  href?: string
}

export const socialLinks: SocialLink[] = [
  {
    label: 'Instagram',
    handle: '@robertnilsen',
    href: 'https://www.instagram.com/robertnilsen',
    icon: 'instagram',
  },
  {
    label: 'LinkedIn',
    handle: '@robertnilsen',
    href: 'https://www.linkedin.com/in/robert-bnilsen',
    icon: 'linkedin',
  },
  {
    label: 'Facebook',
    handle: '@robertnilsen',
    href: 'https://www.facebook.com/profile.php?id=100008334045317',
    icon: 'facebook',
  },
]

export const footerSocialLinks: FooterSocialLink[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/robertnilsen',
    icon: 'facebook',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/robertnilsen',
    icon: 'instagram',
  },
  {
    label: 'X',
    href: 'https://x.com/robertnilsen',
    icon: 'x',
  },
]

export const aboutSummary = [
  'I am a frontend developer focused on building interfaces that feel clear, fast, and dependable from the first interaction.',
  'My work combines responsive design, accessibility, and maintainable React architecture so products stay polished as they grow.',
] as const

export const strengths: Strength[] = [
  {
    title: 'Responsive Design',
    description:
      'I build responsive interfaces with focus on usability, accessibility, and consistent experiences across devices.',
    icon: 'monitor',
  },
  {
    title: 'Frontend Development',
    description:
      'I enjoy building modern web applications using React, JavaScript, and contemporary frontend tooling.',
    icon: 'code',
  },
  {
    title: 'Problem Solving',
    description:
      'I like breaking down complex problems into structured, maintainable, and user-focused solutions.',
    icon: 'spark',
  },
]

export const projects: ProjectItem[] = [
  {
    title: 'TradeAuction',
    description:
      'TradeAuction is a modern auction platform where users can list items for bidding and place bids on items from other users. New users receive 1000 credits to get started. The site is built as a front-end application using the Noroff Auction API.',
    image: semesterProjectScreenshot,
    imageAlt: 'Screenshot of the TradeAuction application running',
    githubUrl: 'https://github.com/Padletut/semester-project-2',
  },
  {
    title: 'Everything Store',
    description:
      'Everything Store is a simple e-commerce application built with React as part of a Front-End Development assignment. Users can browse products, view detailed product information, add items to the cart, and complete a checkout flow.',
    image: javascriptFrameworksScreenshot,
    imageAlt: 'Screenshot of the Everything Store application running',
    githubUrl: 'https://github.com/NoroffFEU/jsfw-2025-v1-robert-fm2ajjf75',
  },
  {
    title: 'Holidaze',
    description:
      'Holidaze is a booking platform for accommodation where users can explore venues, view availability, and complete bookings.',
    image: projectExamScreenshot,
    imageAlt: 'Screenshot of the Holidaze application running',
    githubUrl: 'https://github.com/Padletut/holidaze-noroff-exam',
  },
]

export const contactMethods: ContactMethod[] = [
  {
    label: 'Email me at:',
    value: 'robert@nilsendev.no',
    href: 'mailto:robert@nilsendev.no',
  },
  {
    label: 'Based in:',
    value: 'Holmestrand, Norway',
  },
]