import { Hero } from '@/club/components/sections/hero';
import { Gallery } from '@/club/components/sections/gallery';
import { Club } from '@/club/components/sections/club';
import { Paths } from '@/club/components/sections/paths';
import { About } from '@/club/components/sections/about';
import { Testimonials } from '@/club/components/sections/testimonials';
import { Experiences } from '@/club/components/sections/experiences';
import { Footer } from '@/club/components/sections/footer';
import { PageScripts } from '@/club/components/page-scripts';
import GradualBlur from '@/club/components/ui/gradual-blur';

/**
 * Section order follows the 2026 landing revision:
 *   promise → Santi photos + CTA → what MCE/Club is → who it's for + CTA
 *   → who Santi is → CTA + upcoming events
 *
 * Retired in this revision: the "Statement" break line (the growing Consciencia
 * MCE logo), the "System" trabajo interno/externo block, and "Testimonios",
 * which is being rebuilt.
 */
export default function HomePage() {
  return (
    <>
      <div
        data-elementor-type="wp-page"
        data-elementor-id="1000"
        className="elementor elementor-1000"
      >
        <Hero />
        <Gallery />
        <Club />
        <Paths />
        <About />
        <Testimonials />
        <Experiences />
        <Footer />
      </div>
      {/* Fixed blur along the bottom edge of the viewport. */}
      <GradualBlur
        target="page"
        position="bottom"
        height="56px"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />

      <PageScripts />
    </>
  );
}
