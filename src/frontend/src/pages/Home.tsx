import { Link } from '@tanstack/react-router';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '../components/ScrollReveal';
import FeaturedProjects from '../components/FeaturedProjects';
import ServicesPreview from '../components/ServicesPreview';
import TestimonialsSlider from '../components/TestimonialsSlider';

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          <ScrollReveal>
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm">Creative Graphic Designer</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Crafting Visual
                <span className="gradient-text block">Stories That Inspire</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Transforming ideas into stunning visual experiences through innovative design and creative excellence.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="group">
                    Let's Work Together
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/portfolio">
                  <Button size="lg" variant="outline">
                    View Portfolio
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '150+', label: 'Projects Completed' },
              { number: '50+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '20+', label: 'Awards Won' },
            ].map((stat, index) => (
              <div key={index} className="glass-card p-6 text-center hover-lift">
                <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Testimonials */}
      <TestimonialsSlider />

      {/* CTA Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-20">
          <div className="glass-card p-12 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Bring Your
                <span className="gradient-text block">Vision to Life?</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let's collaborate and create something extraordinary together. Get in touch today!
              </p>
              <Link to="/contact">
                <Button size="lg" className="group">
                  Start Your Project
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
