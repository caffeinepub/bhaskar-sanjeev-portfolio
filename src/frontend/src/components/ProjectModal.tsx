import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { type Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/90 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10"
          onClick={onClose}
        >
          <X />
        </Button>
        
        <img
          src={project.fullImage}
          alt={project.title}
          className="w-full h-96 object-cover rounded-t-lg"
        />
        
        <div className="p-8">
          <div className="text-sm text-primary mb-2">{project.category}</div>
          <h2 className="text-3xl font-bold mb-4">{project.title}</h2>
          <p className="text-lg text-muted-foreground mb-6">{project.description}</p>
          
          {project.technologies && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3">Tools Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full glass-card text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
