'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronDown, MessageCircle, Mail } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Frequently Asked Questions',
  subtitle: 'Everything you need to know about our pricing and plans',
  contactText: 'Still have questions?',
  contactDescription: "Can't find the answer you're looking for? Please chat to our friendly team.",
  contactButtonText: 'Get in touch',
  contactButtonHref: '/contact',
  emailButtonText: 'Email us',
  emailButtonHref: 'mailto:support@company.com',
  faqs: [
    {
      question: "What's included in the free plan?",
      answer:
        'Our free plan includes up to 3 projects, 5GB storage, basic analytics, and community support. Perfect for getting started with small projects and testing our platform.',
    },
    {
      question: 'Can I upgrade or downgrade my plan anytime?',
      answer:
        "Yes, you can change your plan at any time. Upgrades take effect immediately, while downgrades will take effect at the end of your current billing cycle. You'll only pay the prorated difference.",
    },
    {
      question: 'Do you offer refunds?',
      answer:
        "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied within the first 30 days, we'll provide a full refund, no questions asked.",
    },
    {
      question: 'Is there a setup fee?',
      answer:
        'No setup fees ever. You only pay the monthly or annual subscription fee for your chosen plan. We believe in transparent, straightforward pricing.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through Stripe.',
    },
    {
      question: 'Can I cancel my subscription anytime?',
      answer:
        "Yes, you can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period, and you won't be charged again.",
    },
  ],
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => (prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]));
  };

  const handleContactClick = () => {
    navigate(config.contactButtonHref);
  };

  const handleEmailClick = () => {
    navigate(config.emailButtonHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-16">
          {config.faqs.map((faq, index) => (
            <Card key={index} className="bg-card text-card-foreground border-border">
              <Collapsible open={openItems.includes(index)} onOpenChange={() => toggleItem(index)}>
                <CollapsibleTrigger asChild>
                  <button className="w-full p-6 text-left hover:bg-accent/50 transition-colors duration-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold pr-8">
                        <span data-editable={`faqs[${index}].question`}>{faq.question}</span>
                      </h3>
                      <ChevronDown
                        className={`h-5 w-5 text-muted-foreground transition-transform duration-200 flex-shrink-0 ${
                          openItems.includes(index) ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <CardContent className="px-6 pb-6 pt-0">
                    <div className="text-muted-foreground leading-relaxed">
                      <span data-editable={`faqs[${index}].answer`}>{faq.answer}</span>
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>

        {/* Contact Section */}
        <Card className="bg-muted text-muted-foreground border-border">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                <span data-editable="contactText">{config.contactText}</span>
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                <span data-editable="contactDescription">{config.contactDescription}</span>
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleContactClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="contactButtonHref"
                data-href={config.contactButtonHref}
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                <span data-editable="contactButtonText">{config.contactButtonText}</span>
              </Button>
              <Button
                variant="outline"
                onClick={handleEmailClick}
                className="border-border hover:bg-accent hover:text-accent-foreground"
                data-editable-href="emailButtonHref"
                data-href={config.emailButtonHref}
              >
                <Mail className="h-4 w-4 mr-2" />
                <span data-editable="emailButtonText">{config.emailButtonText}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
