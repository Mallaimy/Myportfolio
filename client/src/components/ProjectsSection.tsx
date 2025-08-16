import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, ExternalLink, Github } from "lucide-react";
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
    <section id="projects" className="py-20" data-testid="projects-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto" data-testid="projects-subtitle">
            A showcase of my professional experience and technical contributions across different organizations and domains.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-300 text-lg" data-testid="projects-empty">
              No projects available yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="group hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700"
                data-testid={`project-card-${project.id}`}
              >
                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    data-testid={`project-image-${project.id}`}
                  />
                )}

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    {project.category && (
                      <Badge
                        variant="secondary"
                        className="text-sm font-medium"
                        data-testid={`project-category-${project.id}`}
                      >
                        {project.category}
                      </Badge>
                    )}
                    {project.period && (
                      <span className="text-sm text-gray-500 dark:text-gray-400" data-testid={`project-period-${project.id}`}>
                        {project.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3" data-testid={`project-title-${project.id}`}>
                    {project.title}
                  </h3>

                  {project.organization && (
                    <p className="text-gray-600 dark:text-gray-300 mb-4" data-testid={`project-organization-${project.id}`}>
                      {project.organization}
                    </p>
                  )}

                  <p className="text-gray-600 dark:text-gray-300 mb-6" data-testid={`project-description-${project.id}`}>
                    {project.description}
                  </p>

                  {project.technologies && project.technologies.length > 0 && (
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="tech-tag"
                              data-testid={`project-tech-${project.id}-${index}`}
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4">
                        {project.projectUrl && (
                          <Button
                            variant="default"
                            size="sm"
                            className="flex-1"
                            onClick={() => project.projectUrl && window.open(project.projectUrl, "_blank")}
                            data-testid={`project-view-${project.id}`}
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        )}
                        {project.githubUrl && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => project.githubUrl && window.open(project.githubUrl, "_blank")}
                            data-testid={`project-github-${project.id}`}
                          >
                            <Github className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
