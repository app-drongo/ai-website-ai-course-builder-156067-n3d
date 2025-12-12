'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_CTA = {
  badge: 'Limited Time Offer',
  title: 'Ready to Transform Your Business?',
  subtitle:
    'Join thousands of companies already using our platform to streamline operations and boost productivity.',
  description:
    'Get started with our comprehensive suite of tools designed for modern businesses. No setup fees, cancel anytime.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Schedule Demo',
  secondaryCtaHref: '/demo',
  features: ['14-day free trial', 'No credit card required', '24/7 support included'],
  stats: [
    { icon: 'Zap', value: '99.9%', label: 'Uptime' },
    { icon: 'Shield', value: '256-bit', label: 'Encryption' },
    { icon: 'Rocket', value: '10x', label: 'Faster Setup' },
  ],
  testimonial: 'This platform has revolutionized how we work. The ROI was immediate.',
  testimonialAuthor: 'Sarah Chen, CTO at TechCorp',
  backgroundPattern: true,
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-5 w-5" />;
      case 'Shield':
        return <Shield className="h-5 w-5" />;
      case 'Rocket':
        return <Rocket className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  return (
    <section
      id="cta"
      className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 sm:py-32 overflow-hidden"
    >
      {config.backgroundPattern && <div className="absolute inset-0 bg-grid-pattern opacity-5" />}

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
            >
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Content */}
          <div className="mb-12">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              <span data-editable="title">{config.title}</span>
            </h2>

            <p className="text-xl sm:text-2xl text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-200 transform hover:scale-105"
              onClick={handlePrimaryClick}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight
                className={`ml-2 h-5 w-5 transition-transform duration-200 ${isHovered ? 'translate-x-1' : ''}`}
              />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-200"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Features List */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 text-sm text-muted-foreground">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center">
                <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                <span data-editable={`features[${idx}]`}>{feature}</span>
              </div>
            ))}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {config.stats.map((stat, idx) => (
              <Card
                key={idx}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-200"
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3 text-primary">{getIcon(stat.icon)}</div>
                  <div className="text-2xl font-bold text-foreground mb-1">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Testimonial */}
          <div className="bg-card/30 backdrop-blur-sm border border-border/50 rounded-lg p-8 max-w-2xl mx-auto">
            <blockquote className="text-lg text-foreground mb-4 italic">
              "<span data-editable="testimonial">{config.testimonial}</span>"
            </blockquote>
            <cite className="text-muted-foreground font-medium">
              <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
            </cite>
          </div>
        </div>
      </div>
    </section>
  );
}
