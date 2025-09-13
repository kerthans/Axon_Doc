import { Navbar } from '@/components/sections/navbar'
import { Hero } from '@/components/sections/hero'
import { Features } from '@/components/sections/features'
import { TechAdvantages } from '@/components/sections/tech-advantages'
import { DataSecurity } from '@/components/sections/data-security'
import { TeamIntro } from '@/components/sections/team-intro'
import { CaseStudies } from '@/components/sections/case-studies'
import { PricingPlans } from '@/components/sections/pricing-plans'
import { ContactUs } from '@/components/sections/contact-us'
import { Footer } from '@/components/sections/footer'
import { PageLoader } from '@/components/ui/page-loader'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { organizationStructuredData, softwareStructuredData } from './structured-data'

export default function Home() {
  return (
    <>
      <PageLoader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareStructuredData),
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
        <Navbar />
        <section id="hero">
          <Hero />
        </section>
        <ScrollReveal>
          <section id="features">
            <Features />
          </section>
        </ScrollReveal>
        <ScrollReveal direction="left" delay={0.2}>
          <section id="tech-advantages">
            <TechAdvantages />
          </section>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={0.3}>
          <section id="data-security">
            <DataSecurity />
          </section>
        </ScrollReveal>
        <ScrollReveal delay={0.4}>
          <section id="team">
            <TeamIntro />
          </section>
        </ScrollReveal>
        <ScrollReveal direction="left" delay={0.5}>
          <section id="case-studies">
            <CaseStudies />
          </section>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={0.6}>
          <section id="pricing">
            <PricingPlans />
          </section>
        </ScrollReveal>
        <ScrollReveal delay={0.7}>
          <section id="contact">
            <ContactUs />
          </section>
        </ScrollReveal>
        <Footer />
      </div>
    </>
  )
}
