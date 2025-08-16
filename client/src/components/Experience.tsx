import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      company: "MSF Holland Chad",
      role: "IT Support",
      period: "2023–2024",
      type: "Full-time",
      description: "Provided comprehensive IT support, managed network infrastructure, and ensured system reliability for humanitarian operations.",
      technologies: ["Network Administration", "System Maintenance", "Technical Support", "Infrastructure Management"]
    },
    {
      company: "MSF Holland Chad",
      role: "Data Analyst",
      period: "2022",
      type: "Contract",
      description: "Analyzed operational data, created reports and dashboards, and provided data-driven insights to support decision-making.",
      technologies: ["Data Analysis", "SQL", "Python", "Reporting", "Dashboard Development"]
    },
    {
      company: "Benin Excellence",
      role: "Data Scientist Team Role",
      period: "2022",
      type: "Project-based",
      description: "Collaborated on data science projects, developed predictive models, and contributed to machine learning initiatives.",
      technologies: ["Machine Learning", "Python", "Data Science", "Predictive Modeling", "Team Collaboration"]
    }
  ];

  return (
    <section id="experience" className="section bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Professional <span className="text-blue-600">Experience</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A track record of delivering impactful solutions in challenging environments
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-blue-200"></div>
          
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-8 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>
                
                <div className="ml-20">
                  <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-8">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                        <div className="mb-4 md:mb-0">
                          <h3 className="text-2xl font-bold text-slate-900 mb-1">{experience.role}</h3>
                          <div className="flex items-center text-slate-600 mb-2">
                            <Building className="w-4 h-4 mr-2" />
                            <span className="text-lg">{experience.company}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-2">
                            {experience.period}
                          </div>
                          <div>
                            <Badge variant="secondary" className="text-xs">{experience.type}</Badge>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {experience.description}
                      </p>
                      
                      {experience.role === "IT Support" && (
                        <div className="mb-6">
                          <h4 className="font-semibold text-slate-900 mb-3">Key Achievements:</h4>
                          <ul className="space-y-2 text-slate-600">
                            <li className="flex items-start">
                              <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              Maintained 99.5% system uptime for critical operations
                            </li>
                            <li className="flex items-start">
                              <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              Implemented network security protocols
                            </li>
                            <li className="flex items-start">
                              <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              Provided technical training to staff members
                            </li>
                          </ul>
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}