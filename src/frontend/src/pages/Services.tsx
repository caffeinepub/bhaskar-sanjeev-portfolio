import { Link } from '@tanstack/react-router';
import { Palette, Sparkles, Image, Share2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '../components/ScrollReveal';
import ServiceCard from '../components/ServiceCard';

const services = [
  {
    icon: Palette,
    title: 'Logo Design',
    description: 'Create a unique and memorable logo that perfectly represents your brand identity and values.',
    features: [
      'Custom logo concepts',
      'Multiple revisions',
      'Vector files included',
      'Brand guidelines',
    ],
    price: 'Starting at ₹1,000',
  },
  {
    icon: Sparkles,
    title: 'Branding',
    description: 'Comprehensive brand identity systems that tell your story and connect with your audience.',
    features: [
      'Complete brand identity',
      'Color palette & typography',
      'Business card design',
      'Brand style guide',
    ],
    price: 'Starting at ₹1,500',
  },
  {
    icon: Image,
    title: 'Poster Design',
    description: 'Eye-catching posters that grab attention and effectively communicate your message.',
    features: [
      'Custom poster designs',
      'Print-ready files',
      'Multiple size formats',
      'Unlimited revisions',
    ],
    price: 'Starting at ₹1,000',
  },
  {
    icon: Share2,
    title: 'Social Media Design',
    description: 'Engaging social media graphics that boost your online presence and engagement.',
    features: [
      'Platform-optimized graphics',
      'Content calendar templates',
      'Story & post designs',
      'Brand consistency',
    ],
    price: 'Starting at ₹1,000',
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Professional Design <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Tailored creative solutions to elevate your brand and captivate your audience
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <ServiceCard {...service} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My Design <span className="gradient-text">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven approach to deliver exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your vision and goals' },
              { step: '02', title: 'Concept', description: 'Creating initial design concepts' },
              { step: '03', title: 'Refinement', description: 'Perfecting every detail' },
              { step: '04', title: 'Delivery', description: 'Final files and support' },
            ].map((phase, index) => (
              <div key={index} className="glass-card p-6 text-center hover-lift">
                <div className="text-5xl font-bold gradient-text mb-4">{phase.step}</div>
                <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                <p className="text-muted-foreground">{phase.description}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* CTA Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-20">
          <div className="glass-card p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get <span className="gradient-text">Started?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your project and create something amazing together
            </p>
            <Link to="/contact">
              <Button size="lg">Contact Me Today</Button>
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
