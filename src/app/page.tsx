import { ImmersiveHero } from '@/components/immersive-hero'
import { VisualGallery } from '@/components/visual-gallery'
import { ScrollRevealSection } from '@/components/scroll-reveal-section'
import { MasonryGallery } from '@/components/masonry-gallery'
import { VideoShowcase } from '@/components/video-showcase'
import { StatsSection } from '@/components/stats-section'
import { CTASection } from '@/components/cta-section'

export default function Home() {
  return (
    <>
      <ImmersiveHero />

      <VisualGallery />

      <ScrollRevealSection
        title="Cinematic Excellence"
        imageSrc="/project4.jpg"
        imageAlt="Camera and lenses on a production desk"
        layout="left"
        label="Our Vision"
        description="We craft immersive visual narratives that captivate and inspire audiences. Each frame is meticulously designed to evoke emotion and tell your unique story."
      />

      <VideoShowcase
        title="Featured Reel"
        subtitle="2024 Highlights"
        description="A curated collection of our most impactful work — where creativity meets motion and every frame is intentional."
      />

      <ScrollRevealSection
        title="Visual Storytelling"
        imageSrc="/Portraite/IMGL9543-optimized.jpg"
        imageAlt="Studio portrait of a woman in red"
        layout="right"
        label="Our Process"
        description="Our approach combines cutting-edge technology with artistic vision to create unforgettable experiences that resonate deeply with your audience."
      />

      <StatsSection />

      <MasonryGallery />

      <CTASection />
    </>
  )
}
