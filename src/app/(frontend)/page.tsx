import { Faq } from '@/components/home/Faq'
import { Features, Markets, Why } from '@/components/home/Features'
import { Hero } from '@/components/home/Hero'
import { HowItWorks } from '@/components/home/HowItWorks'
import { BlogTeaser, FinalCta, Testimonials } from '@/components/home/Sections'
import { SiteFooter } from '@/components/site/SiteFooter'

import './home.css'

export default function HomePage() {
  return (
    <>
      <Hero />
      <main id="conteudo">
        <HowItWorks />
        <Features />
        <Why />
        <Markets />
        <Testimonials />
        <Faq />
        <BlogTeaser />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
