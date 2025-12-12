'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Star, Shield, Zap, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  badge: 'New Release',
  title: 'Simple, transparent pricing',
  subtitle: "Choose the perfect plan for your team. Start free, upgrade when you're ready.",
  description:
    'All plans include our core features with 14-day free trial. No setup fees, cancel anytime.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'View Demo',
  secondaryCtaHref: '/demo',
  features: [
    { icon: 'Shield', text: 'Enterprise-grade security' },
    { icon: 'Zap', text: 'Lightning-fast performance' },
    { icon: 'Users', text: '24/7 customer support' },
  ],
  trustIndicator: 'Trusted by 10,000+ companies worldwide',
  rating: '4.9',
  reviewCount: '2,847',
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function PageHeader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Users':
        return <Users className="h-5 w-5" />;
      default:
        return <Star className="h-5 w-5" />;
    }
  };

  return (
    <section id="page-header" className="bg-background text-foreground py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-6">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
            >
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold"
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {config.features.map((feature, idx) => (
              <Card key={idx} className="bg-card text-card-foreground border-border">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3 text-primary">
                    {getIcon(feature.icon)}
                  </div>
                  <p className="text-sm font-medium">
                    <span data-editable={`features[${idx}].text`}>{feature.text}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm font-medium">
                <span data-editable="rating">{config.rating}</span>
                <span className="mx-1">•</span>
                <span data-editable="reviewCount">{config.reviewCount}</span> reviews
              </span>
            </div>

            <div className="hidden sm:block w-px h-4 bg-border"></div>

            <p className="text-sm">
              <span data-editable="trustIndicator">{config.trustIndicator}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
