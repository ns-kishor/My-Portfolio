export type Achievement = {
  slug: string
  title: string
  issuer: string
  year: string
  /** Which project or work this award is tied to. */
  project: string
  /** Path to the PDF (served from /public). */
  pdf: string
  /** Short descriptor for the card subtitle. */
  kind: 'Award' | 'Certificate' | 'Feature' | 'Recognition'
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    slug: 'prompt-engineering-github-copilot',
    title: 'Prompt Engineering',
    issuer: 'GitHub Copilot',
    year: '2025',
    project: 'Prompt Engineering GitHub Copilot',
    pdf: '/achievements/prompt-engineering-github-copilot.pdf',
    kind: 'Certificate',
  },
  {
    slug: 'python-programming-award',
    title: 'Python Programming Award',
    issuer: 'Python Institute',
    year: '2025',
    project: 'Python Programming',
    pdf: '/achievements/python-programming-award.pdf',
    kind: 'Award',
  },
  {
    slug: 'ui-ux-design-certificate',
    title: 'UI/UX Design',
    issuer: 'Design Institute',
    year: '2025',
    project: 'User Interface & Experience Design',
    pdf: '/achievements/ui-ux-design-certificate.pdf',
    kind: 'Certificate',
  },
  {
    slug: 'data-visualisation-certificate-from-tata',
    title: 'Data Visualisation',
    issuer: 'TATA',
    year: '2026',
    project: 'Data Visualisation Award — TATA',
    pdf: '/achievements/data-visualisation-certificate-from-tata.pdf',
    kind: 'Certificate',
  },
  {
    slug: 'gemini-educator-certificate',
    title: 'Gemini Educator',
    issuer: 'Google',
    year: '2025',
    project: 'Gemini Educator Program',
    pdf: '/achievements/gemini-educator-certificate.pdf',
    kind: 'Certificate',
  },
  {
    slug: 'generative-ai-studio-course',
    title: 'Generative AI Studio',
    issuer: 'Google Cloud',
    year: '2025',
    project: 'Generative AI Studio Course',
    pdf: '/achievements/generative-ai-studio-course.pdf',
    kind: 'Certificate',
  },
]
