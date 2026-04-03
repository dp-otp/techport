import { Preloader }        from '@/components/ui/Preloader'
import { HeroSection }      from '@/components/hero/HeroSection'
import { SocialProofStrip } from '@/components/sections/SocialProofStrip'
import { StatsSection }     from '@/components/sections/StatsSection'
import { FeatureGrid }      from '@/components/sections/FeatureGrid'
import { ProcessSection }   from '@/components/sections/ProcessSection'
import { TrustSection }     from '@/components/sections/TrustSection'
import { GlobeSection }     from '@/components/sections/GlobeSection'
import { CTASection }       from '@/components/sections/CTASection'
import { DarkShowcase }     from '@/components/sections/DarkShowcase'

const HR = () => (
  <div aria-hidden="true" style={{
    height: '1px',
    background: 'linear-gradient(to right, transparent 0%, rgba(212,165,90,0.16) 15%, rgba(212,165,90,0.16) 85%, transparent 100%)',
  }} />
)

export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroSection />
      <StatsSection />
      <HR />
      <FeatureGrid />
      <HR />
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sculptural-waves-dark.jpg"
          alt="" aria-hidden="true"
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            objectFit: 'cover', filter: 'brightness(0.8)',
            pointerEvents: 'none',
          }}
        />
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0,
          background: 'rgba(6,14,18,0.72)',
          pointerEvents: 'none',
        }} />
        <ProcessSection />
        <DarkShowcase />
        <GlobeSection />
      </div>
      <CTASection />

    </>
  )
}
