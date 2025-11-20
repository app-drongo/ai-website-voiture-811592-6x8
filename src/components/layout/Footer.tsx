'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Car, MapPin, Phone, Mail, Facebook, Twitter, Instagram } from 'lucide-react';

interface FooterData {
  company: Array<{ label: string; route: string }>;
  legal: Array<{ label: string; route: string }>;
  social: Array<{ label: string; url: string; icon: string }>;
}

interface FooterProps {
  footerData?: FooterData;
}

export default function Footer({ footerData }: FooterProps) {
  const navigate = useSmartNavigation();

  // Default data structure matching the requirements
  const defaultFooterData: FooterData = {
    company: [
      { label: 'À propos', route: '#hero' },
      { label: 'Notre flotte', route: '#flotte' },
      { label: 'Contact', route: '#contact' },
    ],
    legal: [
      { label: 'Conditions générales', route: '/terms' },
      { label: 'Politique de confidentialité', route: '/privacy' },
      { label: 'Mentions légales', route: '/legal' },
    ],
    social: [
      { label: 'Facebook', url: 'https://facebook.com', icon: 'facebook' },
      { label: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
      { label: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
    ],
  };

  const data = footerData || defaultFooterData;

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      default:
        return <Car className="h-5 w-5" />;
    }
  };

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                <Car className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">
                <span data-editable="brandName">AutoRent</span>
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="brandDescription">
                Votre partenaire de confiance pour la location de véhicules. Des voitures premium
                pour tous vos déplacements.
              </span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-editable="address">123 Avenue des Champs, 75008 Paris</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="phone">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="email">contact@autorent.fr</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6">
              <span data-editable="companyTitle">Entreprise</span>
            </h3>
            <ul className="space-y-4">
              {data.company.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground hover:bg-transparent transition-colors"
                    onClick={() => navigate(item.route)}
                  >
                    <span data-editable={`companyLink${index}`}>{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6">
              <span data-editable="legalTitle">Légal</span>
            </h3>
            <ul className="space-y-4">
              {data.legal.map((item, index) => (
                <li key={index}>
                  <Button
                    variant="ghost"
                    className="h-auto p-0 text-muted-foreground hover:text-foreground hover:bg-transparent transition-colors"
                    onClick={() => navigate(item.route)}
                  >
                    <span data-editable={`legalLink${index}`}>{item.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-6">
              <span data-editable="socialTitle">Restez connecté</span>
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              <span data-editable="newsletterText">
                Suivez-nous sur les réseaux sociaux pour nos dernières offres et actualités.
              </span>
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {data.social.map((item, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 border-border hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-200"
                  onClick={() => handleSocialClick(item.url)}
                  aria-label={item.label}
                >
                  {getSocialIcon(item.icon)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-border" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            <span data-editable="copyright">© 2024 AutoRent. Tous droits réservés.</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Button
              variant="ghost"
              className="h-auto p-0 text-muted-foreground hover:text-foreground hover:bg-transparent transition-colors"
              onClick={() => navigate('/cookies')}
            >
              <span data-editable="cookiesLink">Cookies</span>
            </Button>
            <Button
              variant="ghost"
              className="h-auto p-0 text-muted-foreground hover:text-foreground hover:bg-transparent transition-colors"
              onClick={() => navigate('/sitemap')}
            >
              <span data-editable="sitemapLink">Plan du site</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/5 to-transparent pointer-events-none" />
    </section>
  );
}
