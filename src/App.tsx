import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CreationsSection } from './components/CreationsSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { StorySection } from './components/StorySection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { ReservationsSection } from './components/ReservationsSection';
import { ContactNewsletterSection } from './components/ContactNewsletterSection';
import { Footer } from './components/Footer';
import { LightboxImage, LightboxModal } from './components/LightboxModal';

export default function App() {
  const [, setLoaderFinished] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<LightboxImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleLoaderComplete = useCallback(() => {
    setLoaderFinished(true);
  }, []);

  const handleOpenLightbox = useCallback(
    (items: LightboxImage[], index: number) => {
      setLightboxItems(items);
      setLightboxIndex(index);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F4EFE7] text-[#211813]">
        <LoadingScreen onComplete={handleLoaderComplete} />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero />
          <CreationsSection onOpenLightbox={handleOpenLightbox} />
          <SignatureShowcase onOpenLightbox={handleOpenLightbox} />
          <StorySection />
          <ExperienceSection />
          <GallerySection onOpenLightbox={handleOpenLightbox} />
          <ReservationsSection />
          <ContactNewsletterSection />
        </main>

        <Footer />

        <LightboxModal
          items={lightboxItems}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
