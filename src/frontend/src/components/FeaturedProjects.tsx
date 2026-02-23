import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from './ScrollReveal';

const featuredProjects = [
  {
    id: 1,
    title: 'Brand Identity Design',
    category: 'Branding',
    description: 'Complete brand identity for a tech startup',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
  },
  {
    id: 2,
    title: 'Modern Logo Collection',
    category: 'Logo',
    description: 'Minimalist logo designs for various clients',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Social Media Campaign',
    category: 'Social Media',
    description: 'Engaging social media graphics series',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="container mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore some of my recent work and creative solutions
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {featuredProjects.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 100}>
            <Link to="/portfolio">
              <div className="glass-card overflow-hidden group cursor-pointer hover-lift">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="text-sm text-primary mb-2">{project.category}</div>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="text-center">
          <Link to="/portfolio">
            <Button size="lg" variant="outline" className="group">
              View All Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
