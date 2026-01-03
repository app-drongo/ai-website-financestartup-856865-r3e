'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinanceFlow',
  tagline: 'Streamlined financial solutions that grow with your business ambitions.',
  description:
    'Empowering businesses with scalable financial tools and strategic insights for sustainable growth.',

  // Company Links
  companyLinks: [
    { title: 'About Us', href: '/about' },
    { title: 'Careers', href: '/careers' },
  ],

  // Legal Links
  legalLinks: [
    { title: 'Privacy Policy', href: '/privacy' },
    { title: 'Terms of Service', href: '/terms' },
  ],

  // Contact Information
  contactInfo: [
    { type: 'email', value: 'hello@financeflow.com', href: 'mailto:hello@financeflow.com' },
    { type: 'phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  ],

  // Social Links
  socialLinks: [
    { platform: 'linkedin', href: 'https://linkedin.com/company/financeflow' },
    { platform: 'twitter', href: 'https://twitter.com/financeflow' },
  ],

  copyright: '© 2024 FinanceFlow. All rights reserved.',
  address: 'San Francisco, CA',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      window.open(href, href.startsWith('http') ? '_blank' : '_self');
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="https://pub-60de11c8c43b49ea9bd786eb6273aa91.r2.dev/d9ca9754f3219b38125900e1ec0d7b23.svg"
                  alt="Company Logo"
                  width={120}
                  height={40}
                  className="h-8 md:h-10 w-auto object-contain"
                />
              </div>

              <p className="text-muted-foreground mb-4 max-w-md leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {config.contactInfo.map((contact, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleNavigation(contact.href)}
                    data-editable-href={`contactInfo[${idx}].href`}
                    data-href={contact.href}
                  >
                    <div className="flex items-center gap-2">
                      {contact.type === 'email' && <Mail className="h-4 w-4" />}
                      {contact.type === 'phone' && <Phone className="h-4 w-4" />}
                      <span data-editable={`contactInfo[${idx}].value`}>{contact.value}</span>
                    </div>
                  </Button>
                ))}

                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span data-editable="address">{config.address}</span>
                </div>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <nav className="space-y-3">
                {config.companyLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].title`}>{link.title}</span>
                  </Button>
                ))}
              </nav>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Legal</h3>
              <nav className="space-y-3">
                {config.legalLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                  </Button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Section */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyright">{config.copyright}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <Button
                key={idx}
                variant="ghost"
                size="sm"
                className="h-9 w-9 p-0 text-muted-foreground hover:text-foreground hover:bg-accent"
                onClick={() => handleNavigation(social.href)}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
                aria-label={`Follow us on ${social.platform}`}
              >
                {social.platform === 'linkedin' && <Linkedin className="h-4 w-4" />}
                {social.platform === 'twitter' && <Twitter className="h-4 w-4" />}
                {social.platform === 'facebook' && <Facebook className="h-4 w-4" />}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
