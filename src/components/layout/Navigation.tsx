'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Car } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Home', route: '/' },
    { label: 'Flotte', route: '/' },
  ];

  const handleNavClick = (route: string, label: string) => {
    if (label === 'Flotte') {
      // Scroll to flotte section for single-page navigation
      const element = document.getElementById('flotte');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(route);
    }
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => navigate('/')}
          >
            <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
              <Car className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-foreground">
              <span data-editable="brand-name">AutoLux</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map(item => (
              <Button
                key={item.label}
                variant="ghost"
                className="text-foreground hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-lg font-medium transition-all duration-200"
                onClick={() => handleNavClick(item.route, item.label)}
              >
                <span data-editable={`nav-${item.label.toLowerCase()}`}>{item.label}</span>
              </Button>
            ))}

            {/* CTA Button */}
            <Button
              className="ml-4 bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2 rounded-lg font-medium shadow-sm transition-all duration-200 hover:shadow-md"
              onClick={() => {
                const element = document.getElementById('flotte');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <span data-editable="cta-text">Réserver</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground hover:bg-accent hover:text-accent-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-64 opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
          }`}
        >
          <div className="py-4 space-y-2 bg-card/95 backdrop-blur-md rounded-lg mt-2 border border-border shadow-lg">
            {navigationItems.map(item => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full text-left justify-start text-card-foreground hover:bg-accent hover:text-accent-foreground px-4 py-3 rounded-lg font-medium transition-all duration-200"
                onClick={() => handleNavClick(item.route, item.label)}
              >
                <span data-editable={`mobile-nav-${item.label.toLowerCase()}`}>{item.label}</span>
              </Button>
            ))}

            {/* Mobile CTA */}
            <div className="px-4 pt-2">
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-medium shadow-sm transition-all duration-200"
                onClick={() => {
                  const element = document.getElementById('flotte');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                  setIsOpen(false);
                }}
              >
                <span data-editable="mobile-cta-text">Réserver Maintenant</span>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
