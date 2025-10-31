import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface PortfolioCardProps {
  name: string;
  url: string;
  industry: string;
  image?: string;
}

export default function PortfolioCard({ name, url, industry, image }: PortfolioCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
      data-testid={`card-portfolio-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <Card className="overflow-hidden hover-elevate h-full">
        <div className="relative aspect-video overflow-hidden bg-muted">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <ExternalLink className="h-12 w-12" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
            <div className="flex items-center gap-2 text-primary">
              <span className="font-semibold">View Website</span>
              <ExternalLink className="h-4 w-4" />
            </div>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2">{name}</h3>
          <Badge variant="secondary">{industry}</Badge>
        </CardContent>
      </Card>
    </a>
  );
}
