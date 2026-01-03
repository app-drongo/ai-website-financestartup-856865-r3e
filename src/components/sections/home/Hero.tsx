'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, TrendingUp, Shield, Zap } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Financial Growth Made Simple',
  subtitle:
    'Streamlined financial solutions that scale with your business ambitions. From startup to enterprise, we provide the tools and insights you need to thrive.',
  ctaText: 'Start Growing Today',
  ctaHref: '/get-started',
  secondaryCtaText: 'Learn More',
  secondaryCtaHref: '/about',
  features: [
    {
      title: 'Scalable Solutions',
      description: 'Financial tools that grow with your business, from startup to enterprise level',
    },
    {
      title: 'Secure & Reliable',
      description: 'Bank-grade security with 99.9% uptime to keep your finances protected',
    },
    {
      title: 'Lightning Fast',
      description:
        'Process transactions and generate insights in real-time with our optimized platform',
    },
  ],
  stats: [
    { value: '10K+', label: 'Businesses Served' },
    { value: '$2B+', label: 'Transactions Processed' },
    { value: '99.9%', label: 'Uptime Guarantee' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <Image
                src="https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/d9ca9754f3219b38125900e1ec0d7b23.svg"
                alt="Company Logo"
                width={120}
                height={48}
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Solutions
              </Button>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Pricing
              </Button>
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                About
              </Button>
              <Button
                onClick={handlePrimaryClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleSecondaryClick}
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg"
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
            {config.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                  <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                </div>
                <div className="text-muted-foreground">
                  <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 rounded-full bg-primary/10 text-primary">
                      {idx === 0 && <TrendingUp className="h-8 w-8" />}
                      {idx === 1 && <Shield className="h-8 w-8" />}
                      {idx === 2 && <Zap className="h-8 w-8" />}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
