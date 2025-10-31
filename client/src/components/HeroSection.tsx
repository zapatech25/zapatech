import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  backgroundImage?: string;
  fullHeight?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  backgroundImage,
  fullHeight = true,
}: HeroSectionProps) {
  return (
    <section
      className={`relative ${fullHeight ? "min-h-[90vh]" : "min-h-[40vh]"} flex items-center justify-center`}
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background/90" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6">
          {title}
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
          {subtitle}
        </p>
        
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {primaryCta && (
              <Link href={primaryCta.href} data-testid="button-hero-primary">
                <Button size="lg" className="text-lg px-8 py-6">
                  {primaryCta.text}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href} data-testid="button-hero-secondary">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-6 backdrop-blur bg-background/50"
                >
                  {secondaryCta.text}
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
