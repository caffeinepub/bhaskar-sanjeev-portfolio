import { type Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <div
      onClick={onClick}
      className="glass-card overflow-hidden group cursor-pointer hover-lift"
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="text-white">
            <div className="text-sm mb-1">{project.category}</div>
            <div className="text-lg font-semibold">View Details</div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="text-sm text-primary mb-2">{project.category}</div>
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-muted-foreground line-clamp-2">{project.description}</p>
      </div>
    </div>
  );
}
