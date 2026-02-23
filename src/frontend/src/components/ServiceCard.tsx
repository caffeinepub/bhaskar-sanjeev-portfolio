import { Link } from '@tanstack/react-router';
import { Check, LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  price: string;
}

export default function ServiceCard({ icon: Icon, title, description, features, price }: ServiceCardProps) {
  return (
    <div className="glass-card p-8 hover-lift h-full flex flex-col">
      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>
      
      <div className="space-y-3 mb-6 flex-1">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <span className="text-muted-foreground">{feature}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-6 mt-auto">
        <div className="text-2xl font-bold gradient-text mb-4">{price}</div>
        <Link to="/contact">
          <Button className="w-full">Get Started</Button>
        </Link>
      </div>
    </div>
  );
}
