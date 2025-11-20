'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { ChevronDown, MapPin, Calendar, Users, Star } from 'lucide-react';

export default function Hero() {
  const navigate = useSmartNavigation();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const heroImages = [
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2072&q=80',
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const scrollToFlotte = () => {
    const flotteSection = document.getElementById('flotte');
    if (flotteSection) {
      flotteSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Luxury car ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/40" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              <span data-editable="hero-title-1" className="block">
                Premium Car Rental
              </span>
              <span
                data-editable="hero-title-2"
                className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
              >
                Experience
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="hero-subtitle">
                Discover luxury and comfort with our premium fleet. From business trips to weekend
                getaways, we provide exceptional vehicles for every journey.
              </span>
            </p>
          </div>

          {/* Stats */}
          <div
            className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-12">
              <div className="flex items-center gap-2 text-foreground">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <span className="font-semibold">
                  <span data-editable="rating">4.9</span> Rating
                </span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <Users className="w-5 h-5 text-accent" />
                <span className="font-semibold">
                  <span data-editable="customers">50K+</span> Happy Customers
                </span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="font-semibold">
                  <span data-editable="locations">25+</span> Locations
                </span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div
            className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
                onClick={() => navigate('/booking')}
              >
                <Calendar className="w-5 h-5 mr-2" />
                <span data-editable="cta-primary">Book Now</span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-foreground/20 text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                onClick={scrollToFlotte}
              >
                <span data-editable="cta-secondary">View Fleet</span>
              </Button>
            </div>
          </div>

          {/* Quick Booking Card */}
          <div
            className={`transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card/80 backdrop-blur-md border-border/50 p-6 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    <span data-editable="pickup-label">Pick-up Location</span>
                  </label>
                  <div className="flex items-center gap-2 p-3 bg-background/50 rounded-md border border-input">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span
                      className="text-sm text-muted-foreground"
                      data-editable="pickup-placeholder"
                    >
                      Select location
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    <span data-editable="date-label">Pick-up Date</span>
                  </label>
                  <div className="flex items-center gap-2 p-3 bg-background/50 rounded-md border border-input">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span
                      className="text-sm text-muted-foreground"
                      data-editable="date-placeholder"
                    >
                      Select date
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">
                    <span data-editable="duration-label">Duration</span>
                  </label>
                  <div className="flex items-center gap-2 p-3 bg-background/50 rounded-md border border-input">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span
                      className="text-sm text-muted-foreground"
                      data-editable="duration-placeholder"
                    >
                      1 day
                    </span>
                  </div>
                </div>
              </div>
              <Button
                className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => navigate('/search')}
              >
                <span data-editable="search-button">Search Available Cars</span>
              </Button>
            </Card>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <button
          onClick={scrollToFlotte}
          className="flex flex-col items-center gap-2 text-foreground/70 hover:text-foreground transition-colors duration-300 group"
          aria-label="Scroll to fleet section"
        >
          <span className="text-sm font-medium" data-editable="scroll-text">
            Explore Our Fleet
          </span>
          <ChevronDown className="w-6 h-6 animate-bounce group-hover:scale-110 transition-transform duration-300" />
        </button>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentImageIndex
                ? 'bg-primary w-8'
                : 'bg-foreground/30 hover:bg-foreground/50'
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
