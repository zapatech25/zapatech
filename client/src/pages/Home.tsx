import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import PortfolioCard from "@/components/PortfolioCard";
import StatsSection from "@/components/StatsSection";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Code, TrendingUp, Zap, Package, ArrowRight } from "lucide-react";
import heroImage from '@assets/generated_images/Software_development_team_hero_image_2f2183b4.png';
import customSoftwareImage from '@assets/generated_images/Custom_software_development_service_8f982995.png';
import marketingImage from '@assets/generated_images/Digital_marketing_service_illustration_4c336ace.png';
import automationImage from '@assets/generated_images/Workflow_automation_service_illustration_04a9beab.png';
import solutionImage from '@assets/generated_images/Complete_solution_packages_illustration_0193c4d1.png';
import hubstixImage from '@assets/www.hubstix.com_1761329992357.png';
import beezticImage from '@assets/www.beeztic.com_1761329992355.png';
import korapodImage from '@assets/www.korapod.com_1761329992357.png';

export default function Home() {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Advanced custom applications for retail, ecommerce, hospitality, and healthcare industries.",
      features: [
        "Scalable web applications",
        "Mobile app development",
        "Cloud-native solutions",
        "API integration"
      ],
      image: customSoftwareImage,
    },
    {
      icon: TrendingUp,
      title: "Deep-Dive Marketing",
      description: "Comprehensive marketing strategies and execution to grow your business.",
      features: [
        "Digital marketing campaigns",
        "SEO & content strategy",
        "Social media management",
        "Analytics & reporting"
      ],
      image: marketingImage,
    },
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Build automated systems to streamline your business operations.",
      features: [
        "Process automation",
        "Integration solutions",
        "Efficiency optimization",
        "Custom workflow design"
      ],
      image: automationImage,
    },
    {
      icon: Package,
      title: "Complete Solution Packages",
      description: "Everything from development to marketing and optimization in one package.",
      features: [
        "End-to-end development",
        "Marketing & promotion",
        "Ongoing maintenance",
        "Growth consulting"
      ],
      image: solutionImage,
    },
  ];

  const featuredPortfolio = [
    { name: "Hubstix", url: "https://www.hubstix.com", industry: "Event Management", image: hubstixImage },
    { name: "Beeztic", url: "https://www.beeztic.com", industry: "Healthcare", image: beezticImage },
    { name: "Korapod", url: "https://www.korapod.com", industry: "Classifieds", image: korapodImage },
  ];

  const stats = [
    { value: "100+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
    { value: "20+", label: "Years Experience" },
    { value: "10+", label: "Team Members" },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Transform Your Business with Custom Software"
        subtitle="We build advanced applications for retail, ecommerce, hospitality, and healthcare industries with complete marketing and automation support."
        primaryCta={{ text: "Get Started", href: "/contact" }}
        secondaryCta={{ text: "View Our Work", href: "/portfolio" }}
        backgroundImage={heroImage}
      />

      <StatsSection stats={stats} />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete solutions to transform your business from development to marketing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Featured Work
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by leading companies across multiple industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPortfolio.map((project, index) => (
              <PortfolioCard key={index} {...project} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/portfolio" data-testid="link-view-all-work">
              <Button size="lg" variant="outline">
                View All Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how we can help you achieve your goals with custom software and marketing solutions.
          </p>
          <Link href="/contact" data-testid="button-cta-bottom">
            <Button size="lg" className="text-lg px-8 py-6">
              Get In Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
