import type { Metadata } from 'next'
import {
  PortfolioHero, WorkIndex, WebsitesList, Capabilities, Experience, Toolkit, ContactBlock,
} from '@/components/portfolio/Sections'
import JsonLd from '@/components/seo/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { profile, education } from '@/lib/portfolio'

const title = `${profile.name} — ${profile.role}`
const description =
  'AI Engineer and Software Engineer building LLM apps, AI agents, RAG, generative video, React websites, React Native apps, FastAPI / Flask / PHP backends, cloud deployment, Shopify stores and video editing. 30+ projects, 100% Job Success, 5.0 rating.'

export const metadata: Metadata = {
  ...pageMetadata({ title, description, path: '/' }),
  title: { absolute: title },
}

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin].filter(Boolean),
  alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
  knowsAbout: ['Artificial intelligence', 'Large language models', 'RAG', 'AI agents', 'Generative AI', 'React', 'React Native', 'FastAPI', 'Flask', 'PHP', 'MySQL', 'Supabase', 'Next.js', 'RunPod', 'AWS', 'Vercel', 'Railway', 'Shopify', 'Pinterest Ads', 'Video editing'],
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personSchema]} />
      <PortfolioHero />
      <WorkIndex />
      <WebsitesList />
      <Capabilities />
      <Experience />
      <Toolkit />
      <ContactBlock />
    </>
  )
}
