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
          <h2 className="heading text-slate-900 mb-4">Work Experience</h2>
          <p className="subheading max-w-2xl mx-auto">
            Professional journey building expertise in IT support, data analysis, and cloud solutions
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="card-subtle hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div className="flex items-center mb-2 md:mb-0">
                      <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mr-4">
                        <Building className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{experience.role}</h3>
                        <p className="text-lg text-slate-600">{experience.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-slate-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">{experience.period}</span>
                      <Badge variant="secondary" className="ml-2">{experience.type}</Badge>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {experience.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}