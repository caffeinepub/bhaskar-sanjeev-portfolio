import { Briefcase } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const experiences = [
  {
    year: '2021 - Present',
    title: 'Senior Graphic Designer',
    company: 'Creative Studio Pro',
    description: 'Leading design projects for major brands, managing a team of junior designers, and developing comprehensive brand identities.',
  },
  {
    year: '2019 - 2021',
    title: 'Graphic Designer',
    company: 'DesignHub Agency',
    description: 'Created visual content for diverse clients, specialized in logo design and brand development, collaborated with marketing teams.',
  },
  {
    year: '2018 - 2019',
    title: 'Junior Designer',
    company: 'StartUp Designs',
    description: 'Assisted in various design projects, learned industry best practices, developed skills in Adobe Creative Suite.',
  },
  {
    year: '2017 - 2018',
    title: 'Freelance Designer',
    company: 'Self-Employed',
    description: 'Built portfolio through freelance projects, worked with small businesses and startups, established client relationships.',
  },
];

export default function ExperienceTimeline() {
  return (
    <section className="container mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My professional journey in the design industry
          </p>
        </div>
      </ScrollReveal>

      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent" />
          
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'}`}>
                <div className={`glass-card p-6 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary rounded-full -translate-x-1/2 border-4 border-background" />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-primary mb-1">{exp.year}</div>
                      <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                      <div className="text-muted-foreground font-medium mb-2">{exp.company}</div>
                      <p className="text-muted-foreground">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
