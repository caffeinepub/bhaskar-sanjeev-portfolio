import { Link } from '@tanstack/react-router';
import { Palette, Sparkles, Image, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from './ScrollReveal';

const services = [
  {
    icon: Palette,
    title: 'Logo Design',
    description: 'Unique and memorable logos that capture your brand essence',
  },
  {
    icon: Sparkles,
    title: 'Branding',
    description: 'Complete brand identity systems that tell your story',
  },
  {
    icon: Image,
    title: 'Poster Design',
    description: 'Eye-catching posters that grab attention and inspire action',
  },
  {
    icon: Share2,
    title: 'Social Media Design',
    description: 'Engaging graphics that boost your social media presence',
  },
];

export default function ServicesPreview() {
  return (
    <section className="container mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional design services tailored to your needs
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card p-6 hover-lift">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal>
        <div className="text-center">
          <Link to="/services">
            <Button size="lg">Explore All Services</Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
