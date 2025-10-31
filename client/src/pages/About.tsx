import HeroSection from "@/components/HeroSection";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Lightbulb, Award } from "lucide-react";
import teamImage from '@assets/generated_images/Professional_team_photo_33b2876d.png';

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Customer-Focused",
      description: "We put our clients first, delivering solutions that truly meet their needs and exceed expectations.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our diverse team brings together the best talent in software development, marketing, and business consulting.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of the curve, using cutting-edge technologies and creative strategies to solve complex problems.",
    },
    {
      icon: Award,
      title: "Quality First",
      description: "Excellence is not optional. We maintain the highest standards in everything we build and deliver.",
    },
  ];

  return (
    <div className="min-h-screen">
      <HeroSection
        title="About Zapa Technologies"
        subtitle="Building the future of business software, one solution at a time"
        fullHeight={false}
      />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                At Zapa Technologies, we're dedicated to transforming businesses through innovative software solutions and strategic marketing. 
                We believe that every company deserves access to world-class technology and marketing expertise.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Founded 2 years ago, we've grown from a small startup to a trusted partner for businesses across retail, 
                ecommerce, hospitality, and healthcare industries. Our complete solution approach means we handle everything from 
                initial development to ongoing marketing and optimization.
              </p>
              <p className="text-lg text-muted-foreground">
                We don't just build software – we build partnerships. Your success is our success, and we're committed to 
                delivering solutions that drive real, measurable results for your business.
              </p>
            </div>
            <div>
              <Card className="overflow-hidden">
                <img
                  src={teamImage}
                  alt="Zapa Technologies Team"
                  className="w-full h-auto object-cover"
                />
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-center">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              2 years of rapid innovation and growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-display font-bold text-primary mb-2">2023</div>
              <h3 className="text-xl font-semibold mb-2">Founded</h3>
              <p className="text-muted-foreground">
                Started with a vision to revolutionize business software solutions
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-display font-bold text-primary mb-2">2024</div>
              <h3 className="text-xl font-semibold mb-2">Rapid Growth</h3>
              <p className="text-muted-foreground">
                Expanded to 10+ team members and broadened service offerings
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-display font-bold text-primary mb-2">2025</div>
              <h3 className="text-xl font-semibold mb-2">Innovation Leader</h3>
              <p className="text-muted-foreground">
                Now serving 50+ clients with cutting-edge solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Ready to transform your business? Get in touch and let's discuss how we can help.
          </p>
          <a href="/contact" data-testid="button-cta-about">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover-elevate active-elevate-2 h-10 px-8 py-6 text-lg min-h-10 border border-primary-border">
              Contact Us
            </button>
          </a>
        </div>
      </section>
    </div>
  );
}
