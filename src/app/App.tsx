import { HeroSection } from '@/app/components/hero-section';
import { SpiritSection } from '@/app/components/spirit-section';
import { ExcellenceSection } from '@/app/components/excellence-section';
import { WhatsNewSection } from '@/app/components/whats-new-section';
import { BehindScenesSection } from '@/app/components/behind-scenes-section';
import { HallOfFameSection } from '@/app/components/hall-of-fame-section';
import { JourneySection } from '@/app/components/journey-section';
import { Footer } from '@/app/components/footer';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <SpiritSection />
      <ExcellenceSection />
      <WhatsNewSection />
      <BehindScenesSection />
      <HallOfFameSection />
      <JourneySection />
      <Footer />
    </div>
  );
}
