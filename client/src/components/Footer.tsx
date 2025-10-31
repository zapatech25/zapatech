import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-display font-bold mb-4">
              <span className="text-primary">Zapa</span>
              <span className="text-foreground">Technologies</span>
            </h3>
            <p className="text-muted-foreground text-sm">
              Premier software development company specializing in custom applications and complete business solutions.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" data-testid="link-footer-home">
                  <span className="text-muted-foreground hover-elevate cursor-pointer">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/services" data-testid="link-footer-services">
                  <span className="text-muted-foreground hover-elevate cursor-pointer">Services</span>
                </Link>
              </li>
              <li>
                <Link href="/portfolio" data-testid="link-footer-portfolio">
                  <span className="text-muted-foreground hover-elevate cursor-pointer">Portfolio</span>
                </Link>
              </li>
              <li>
                <Link href="/about" data-testid="link-footer-about">
                  <span className="text-muted-foreground hover-elevate cursor-pointer">About</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Custom Software Development</li>
              <li>Deep-Dive Marketing</li>
              <li>Workflow Automation</li>
              <li>Graphic & Video Design</li>
              <li>AI Integration</li>
              <li>Complete Solution Packages</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@zapatechnologies.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>+44 7861 669 500</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Manchester, United Kingdom</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {currentYear} Zapa Technologies. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" data-testid="link-footer-privacy">
                <span className="hover-elevate cursor-pointer">Privacy Policy</span>
              </Link>
              <Link href="/terms-of-use" data-testid="link-footer-terms">
                <span className="hover-elevate cursor-pointer">Terms of Use</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
