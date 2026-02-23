import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import PortfolioFilter from '../components/PortfolioFilter';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import { portfolioProjects, type Project } from '../data/portfolioData';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = activeFilter === 'All'
    ? portfolioProjects
    : portfolioProjects.filter(project => project.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Explore my creative work across various design disciplines
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Filter */}
      <section className="container mx-auto px-4 pb-12">
        <ScrollReveal>
          <PortfolioFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </ScrollReveal>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 50}>
              <ProjectCard project={project} onClick={() => setSelectedProject(project)} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
