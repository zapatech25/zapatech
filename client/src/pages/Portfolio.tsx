import HeroSection from "@/components/HeroSection";
import PortfolioCard from "@/components/PortfolioCard";
import hubstixImage from '@assets/www.hubstix.com_1761329992357.png';
import korapodImage from '@assets/www.korapod.com_1761329992357.png';
import beezticImage from '@assets/www.beeztic.com_1761329992355.png';
import petzapaImage from '@assets/www.petzapa.com_1761329992358.png';
import zenImage from '@assets/www.zen.co.uk_1761329992359.png';
import lancashireImage from '@assets/www.lancashiretextiles.com_1761329992357.png';
import wilkoImage from '@assets/www.wilko.com_1761329992359.png';
import spencerImage from '@assets/www.spencergas.com_1761329992358.png';
import tksupportImage from '@assets/www.tksupportltd.com_1761329992359.png';

export default function Portfolio() {
  const portfolioItems = [
    {
      name: "Hubstix",
      url: "https://www.hubstix.com",
      industry: "Event Management",
      image: hubstixImage,
    },
    {
      name: "Korapod",
      url: "https://www.korapod.com",
      industry: "Classifieds",
      image: korapodImage,
    },
    {
      name: "Beeztic",
      url: "https://www.beeztic.com",
      industry: "Healthcare",
      image: beezticImage,
    },
    {
      name: "PetZapa",
      url: "https://www.petzapa.com",
      industry: "Ecommerce",
      image: petzapaImage,
    },
    {
      name: "Beeztic Pro",
      url: "https://www.beeztic.pro",
      industry: "Healthcare",
      image: beezticImage,
    },
    {
      name: "Zen",
      url: "https://www.zen.co.uk",
      industry: "Retail",
      image: zenImage,
    },
    {
      name: "Lancashire Textiles",
      url: "https://www.lancashiretextiles.com",
      industry: "Ecommerce",
      image: lancashireImage,
    },
    {
      name: "Wilko",
      url: "https://www.wilko.com",
      industry: "Retail",
      image: wilkoImage,
    },
    {
      name: "Spencer Gas",
      url: "https://www.spencergas.com",
      industry: "Utilities",
      image: spencerImage,
    },
    {
      name: "TK Support",
      url: "https://www.tksupportltd.com",
      industry: "Healthcare",
      image: tksupportImage,
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Our Work"
        subtitle="Trusted by leading companies across multiple industries"
        fullHeight={false}
      />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We've partnered with businesses of all sizes to deliver exceptional software solutions. 
              Click on any project to visit the live website and see our work in action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioItems.map((project, index) => (
              <PortfolioCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's create something amazing for your business. Get in touch to start your project.
          </p>
          <a href="/contact" data-testid="button-cta-portfolio">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover-elevate active-elevate-2 h-10 px-8 py-6 text-lg min-h-10 border border-primary-border">
              Start Your Project
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
