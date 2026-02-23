import { Award, Briefcase, Code, Palette } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SkillsProgress from '../components/SkillsProgress';
import ExperienceTimeline from '../components/ExperienceTimeline';
import Achievements from '../components/Achievements';

export default function About() {
  return (
    <div className="pt-20">
      {/* Bio Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal delay={0.2}>
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About <span className="gradient-text">Me</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-6">
                Hi, I'm Bhaskar Sanjeev, a passionate Creative Graphic Designer with over 5 years of experience in transforming ideas into stunning visual experiences.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                I specialize in creating unique brand identities, memorable logos, and engaging visual content that helps businesses stand out in today's competitive market. My approach combines creativity with strategic thinking to deliver designs that not only look beautiful but also achieve your business goals.
              </p>
              <p className="text-lg text-muted-foreground">
                When I'm not designing, you'll find me exploring new design trends, experimenting with different art styles, and continuously learning to stay at the forefront of the creative industry.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills Section */}
      <SkillsProgress />

      {/* Experience Timeline */}
      <ExperienceTimeline />

      {/* Achievements */}
      <Achievements />

      {/* Personal Values */}
      <ScrollReveal>
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Palette, title: 'Creativity', description: 'Pushing boundaries with innovative designs' },
              { icon: Code, title: 'Precision', description: 'Attention to every detail matters' },
              { icon: Briefcase, title: 'Professionalism', description: 'Delivering excellence consistently' },
              { icon: Award, title: 'Quality', description: 'Never compromising on standards' },
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="glass-card p-6 text-center hover-lift">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
