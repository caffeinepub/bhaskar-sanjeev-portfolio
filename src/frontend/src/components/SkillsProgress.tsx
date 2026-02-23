import { useEffect, useRef, useState } from 'react';
import { Progress } from '@/components/ui/progress';
import ScrollReveal from './ScrollReveal';

const skills = [
  { name: 'Adobe Photoshop', level: 95 },
  { name: 'Adobe Illustrator', level: 90 },
  { name: 'Figma', level: 88 },
  { name: 'Brand Identity Design', level: 92 },
  { name: 'Typography', level: 85 },
  { name: 'UI/UX Design', level: 80 },
];

export default function SkillsProgress() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="container mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expertise across various design tools and disciplines
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-8">
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <ScrollReveal key={index} delay={index * 50}>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <Progress
                    value={isVisible ? skill.level : 0}
                    className="h-2 skill-progress"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
