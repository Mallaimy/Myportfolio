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
      description: "Automated deployment pipeline for cloud resources using Infrastructure as Code principles.",
      technologies: ["AWS", "Terraform", "Python", "Docker"],
      type: "Infrastructure",
      status: "In Progress",
      statusColor: "bg-orange-100 text-orange-800"
    },
    {
      id: 2,
      title: "Data Analytics Dashboard",
      description: "Real-time analytics platform for operational data visualization and reporting.",
      technologies: ["Python", "SQL", "React", "D3.js"],
      type: "Data Science",
      status: "Planning",
      statusColor: "bg-blue-100 text-blue-800"
    },
    {
      id: 3,
      title: "Network Monitoring System",
      description: "Comprehensive network monitoring solution with automated alerting and reporting.",
      technologies: ["Python", "SNMP", "Grafana", "InfluxDB"],
      type: "Network",
      status: "Concept",
      statusColor: "bg-gray-100 text-gray-800"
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Featured <span className="text-blue-600">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Innovative solutions showcasing technical expertise and problem-solving capabilities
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
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${project.statusColor}`}>
                      {project.status}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs bg-gray-50 text-gray-700 border-gray-200">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-3 mt-auto">
                    <Button variant="outline" size="sm" disabled className="flex-1 text-gray-400 border-gray-200">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                    <Button variant="outline" size="sm" disabled className="flex-1 text-gray-400 border-gray-200">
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