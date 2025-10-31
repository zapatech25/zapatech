import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Software_development_team_hero_image_2f2183b4.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      title="Transform Your Business with Custom Software Solutions"
      subtitle="We build advanced applications for retail, ecommerce, hospitality, and healthcare industries with complete marketing and automation support."
      primaryCta={{ text: "Get Started", href: "/contact" }}
      secondaryCta={{ text: "View Our Work", href: "/portfolio" }}
      backgroundImage={heroImage}
      fullHeight={true}
    />
  );
}
