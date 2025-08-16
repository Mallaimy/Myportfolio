import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Plus } from "lucide-react";

export default function Projects() {
  // Placeholder projects - easily expandable
  const projects = [
    {
      id: 1,
      title: "Cloud Infrastructure Automation",
      description: "Automated AWS infrastructure deployment using Terraform and CI/CD pipelines for improved scalability and reliability.",
      technologies: ["AWS", "Terraform", "CI/CD", "Python"],
      type: "Infrastructure",
      status: "Coming Soon"
    },
    {
      id: 2,
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for real-time data visualization and business intelligence reporting using modern web technologies.",
      technologies: ["Python", "SQL", "React", "Chart.js"],
      type: "Data Science",
      status: "Coming Soon"
    },
    {
      id: 3,
      title: "Network Monitoring System",
      description: "Comprehensive network monitoring solution with automated alerting and performance analytics for enterprise environments.",
      technologies: ["Python", "Cisco", "SNMP", "MongoDB"],
      type: "Network",
      status: "Coming Soon"
    }
  ];

  return (
    <section id="projects" className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading text-slate-900 mb-4">Featured Projects</h2>
          <p className="subheading max-w-2xl mx-auto">
            Showcasing innovative solutions in cloud architecture, data analysis, and network management
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="card-subtle hover:shadow-xl transition-all duration-300 hover:scale-105 h-full">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="secondary">{project.type}</Badge>
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      {project.status}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3">
                    <Button variant="outline" size="sm" disabled className="flex-1">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button variant="outline" size="sm" disabled className="flex-1">
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Add Project Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Card className="card-subtle border-dashed border-2 border-slate-300 hover:border-slate-400 transition-colors">
            <CardContent className="p-12">
              <Plus className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">More Projects Coming Soon</h3>
              <p className="text-slate-500">
                Exciting projects in development. Stay tuned for updates!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}