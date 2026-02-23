import { Award, Trophy, Star, Target } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const achievements = [
  {
    icon: Trophy,
    title: 'Best Designer Award 2023',
    description: 'Recognized for outstanding creative work in brand identity design',
  },
  {
    icon: Star,
    title: 'Featured in Design Magazine',
    description: 'Portfolio featured in leading international design publication',
  },
  {
    icon: Award,
    title: 'Client Satisfaction 98%',
    description: 'Consistently high ratings from satisfied clients worldwide',
  },
  {
    icon: Target,
    title: '150+ Projects Delivered',
    description: 'Successfully completed diverse projects across multiple industries',
  },
];

export default function Achievements() {
  return (
    <section className="container mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Milestones and accolades throughout my career
          </p>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass-card p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                    <p className="text-muted-foreground">{achievement.description}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
