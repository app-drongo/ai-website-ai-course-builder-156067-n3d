'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap, Users, BarChart3, Palette, Shield } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Everything You Need to Build Amazing Courses',
  sectionSubtitle: 'Powerful AI tools designed for modern course creators',
  features: [
    {
      icon: 'Brain',
      title: 'AI Course Generator',
      description:
        'Transform your ideas into structured courses with our intelligent content generation system',
      badge: 'Core Feature',
    },
    {
      icon: 'Zap',
      title: 'Smart Content Creation',
      description:
        'Generate engaging lessons, quizzes, and assignments automatically based on your expertise',
      badge: 'Popular',
    },
    {
      icon: 'Users',
      title: 'Student Analytics',
      description:
        'Track learner progress and engagement with detailed insights and performance metrics',
      badge: 'Pro',
    },
    {
      icon: 'BarChart3',
      title: 'Performance Tracking',
      description: 'Monitor course effectiveness and optimize content based on real-time data',
      badge: 'Analytics',
    },
    {
      icon: 'Palette',
      title: 'Custom Branding',
      description: 'Personalize your courses with custom themes, logos, and branding elements',
      badge: 'Design',
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'Bank-level security with SSO integration and advanced user management',
      badge: 'Enterprise',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Brain,
  Zap,
  Users,
  BarChart3,
  Palette,
  Shield,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : <Brain className="h-8 w-8" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon and Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="mt-6 pt-6 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center text-sm text-primary font-medium">
                    Learn more
                    <svg
                      className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16 p-8 bg-muted/30 rounded-2xl border border-border">
          <h3 className="text-2xl font-semibold mb-4">
            Ready to revolutionize your course creation?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of educators who are already using AI to create engaging, effective
            courses in minutes, not months.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
              No credit card required
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
              14-day free trial
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
              Cancel anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
