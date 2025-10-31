import HeroSection from "@/components/HeroSection";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Code, TrendingUp, Zap, Package, Check, Palette, Brain, Users } from "lucide-react";
import customSoftwareImage from '@assets/generated_images/Custom_software_development_service_8f982995.png';
import marketingImage from '@assets/generated_images/Digital_marketing_service_illustration_4c336ace.png';
import automationImage from '@assets/generated_images/Workflow_automation_service_illustration_04a9beab.png';
import solutionImage from '@assets/generated_images/Complete_solution_packages_illustration_0193c4d1.png';
import graphicDesignImage from '@assets/generated_images/Graphic_video_design_service_ed403a9d.png';
import aiIntegrationImage from '@assets/generated_images/AI_integration_service_illustration_63b2fc83.png';
import leadGenerationImage from '@assets/generated_images/Lead_generation_service_illustration_033b149c.png';

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "We specialize in creating advanced custom applications tailored to your industry needs. Our development team brings years of experience in retail, ecommerce, hospitality, and healthcare sectors.",
      image: customSoftwareImage,
      benefits: [
        "Scalable web and mobile applications",
        "Cloud-native architecture",
        "API development and integration",
        "Legacy system modernization",
        "Real-time data processing",
        "Cross-platform compatibility"
      ],
    },
    {
      icon: TrendingUp,
      title: "Deep-Dive Marketing",
      description: "Our comprehensive marketing strategies go beyond basic promotion. We dive deep into your market, understand your customers, and create campaigns that drive real results.",
      image: marketingImage,
      benefits: [
        "Multi-channel marketing campaigns",
        "SEO and content optimization",
        "Social media strategy and management",
        "Email marketing automation",
        "Analytics and performance tracking",
        "Conversion rate optimization"
      ],
    },
    {
      icon: Zap,
      title: "Workflow Automation",
      description: "Streamline your operations with intelligent automation. We build systems that handle repetitive tasks, reduce errors, and free your team to focus on what matters most.",
      image: automationImage,
      benefits: [
        "Business process automation",
        "Custom workflow design",
        "Third-party integration",
        "Data synchronization",
        "Automated reporting",
        "Task scheduling and management"
      ],
    },
    {
      icon: Package,
      title: "Complete Solution Packages",
      description: "Get everything you need in one comprehensive package. From initial development through marketing and ongoing optimization, we handle it all so you can focus on running your business.",
      image: solutionImage,
      benefits: [
        "End-to-end software development",
        "Integrated marketing campaigns",
        "Workflow automation setup",
        "Ongoing maintenance and support",
        "Growth consulting",
        "Regular performance reviews"
      ],
    },
    {
      icon: Palette,
      title: "Graphic & Video Design",
      description: "We bring your brand story to life with compelling visuals. Our creative team specializes in custom graphic design and professional video production, crafting everything from brand identities and marketing materials to engaging video ads that capture audience attention and drive results.",
      image: graphicDesignImage,
      benefits: [
        "Custom brand identity design",
        "Professional video production",
        "Marketing materials and collateral",
        "Engaging video advertisements",
        "Social media graphics",
        "Motion graphics and animation"
      ],
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Harness the power of Artificial Intelligence to create smarter, more intuitive digital experiences. We integrate advanced AI capabilities into custom websites and applications, including AI-powered chatbots for 24/7 customer service and intelligent recommendation engines to deliver personalized content to your users.",
      image: aiIntegrationImage,
      benefits: [
        "AI-powered chatbots for customer service",
        "Intelligent recommendation engines",
        "Natural language processing",
        "Personalized content delivery",
        "Predictive analytics",
        "Machine learning integration"
      ],
    },
    {
      icon: Users,
      title: "Custom Lead Generation",
      description: "Build your pipeline with precision. Through a targeted process of discovery, engagement, and qualification, we actively find, attract, and deliver a customized list of high-intent leads who are genuinely interested in what you offer, giving your sales team a powerful head start.",
      image: leadGenerationImage,
      benefits: [
        "Targeted audience discovery and research",
        "Multi-channel prospect engagement",
        "Lead qualification and scoring",
        "Customized lead delivery system",
        "High-intent customer identification",
        "Sales pipeline acceleration"
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive solutions to transform and grow your business"
        fullHeight={false}
      />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    {service.description}
                  </p>
                  <div className="space-y-3 mb-8">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  <Link href="/contact" data-testid={`button-contact-${service.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <Button size="lg">Get Started</Button>
                  </Link>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <Card className="overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-auto object-cover"
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Let's Build Something Amazing Together
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Ready to take your business to the next level? Contact us to discuss your project.
          </p>
          <Link href="/contact" data-testid="button-cta-services">
            <Button size="lg">Contact Us</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
