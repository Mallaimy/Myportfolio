import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, ExternalLink, Github, Sparkles, Zap } from "lucide-react";
import type { Project } from "@shared/schema";

export default function ProjectsSection() {
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    retry: false,
  });

  if (isLoading) {
    return (
      <section id="projects" className="py-20" data-testid="projects-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <Card>
                  <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-t-lg"></div>
                  <CardContent className="p-6">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="md:ml-72 py-20 px-6 md:px-12" data-testid="projects-section">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto" data-testid="projects-subtitle">
            A showcase of my professional experience and technical contributions.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-gray-50 dark:bg-slate-800 p-12 rounded-lg max-w-2xl mx-auto">
              <p className="text-gray-600 dark:text-gray-300 text-lg" data-testid="projects-empty">
                No projects available yet. Check back soon!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden professional-shadow border border-gray-200 dark:border-gray-700 hover:border-primary transition-all duration-300"
                data-testid={`project-card-${project.id}`}
              >
                {/* Project Image */}
                {project.imageUrl && (
                  <div className="relative overflow-hidden">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-48 object-cover"
                      data-testid={`project-image-${project.id}`}
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Category and Period */}
                  <div className="flex items-center justify-between mb-4">
                    {project.category && (
                      <Badge
                        className="bg-primary-light text-primary border-primary font-semibold"
                        data-testid={`project-category-${project.id}`}
                      >
                        {project.category}
                      </Badge>
                    )}
                    {project.period && (
                      <span className="text-sm text-gray-400" data-testid={`project-period-${project.id}`}>
                        {project.period}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3" data-testid={`project-title-${project.id}`}>
                    {project.title}
                  </h3>

                  {/* Organization */}
                  {project.organization && (
                    <p className="text-primary font-medium mb-4" data-testid={`project-organization-${project.id}`}>
                      {project.organization}
                    </p>
                  )}

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed" data-testid={`project-description-${project.id}`}>
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="outline"
                            className="border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-primary hover:text-primary transition-colors"
                            data-testid={`project-tech-${project.id}-${techIndex}`}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    {project.projectUrl && (
                      <Button
                        className="flex-1 bg-primary hover:bg-primary-dark text-white font-medium"
                        onClick={() => project.projectUrl && window.open(project.projectUrl, "_blank")}
                        data-testid={`project-view-${project.id}`}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    )}
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        className="border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-primary hover:text-primary"
                        onClick={() => project.githubUrl && window.open(project.githubUrl, "_blank")}
                        data-testid={`project-github-${project.id}`}
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
