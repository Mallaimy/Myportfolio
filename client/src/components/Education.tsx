import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "BSc, Data Developer",
      institution: "University of N'djamena, Chad",
      year: "2022",
      type: "Bachelor's Degree",
      description: "Focused on data development, database management, and software engineering principles.",
      highlights: ["Data Structures", "Database Design", "Software Development", "Data Analysis"]
    },
    {
      degree: "BSc, Network & Telecoms",
      institution: "National High School of Information Technology, Chad",
      year: "2021",
      type: "Bachelor's Degree",
      description: "Specialized in network administration, telecommunications, and infrastructure management.",
      highlights: ["Network Administration", "Telecommunications", "Infrastructure", "System Management"]
    }
  ];

  return (
    <section id="education" className="section bg-slate-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading text-slate-900 mb-4">Education</h2>
          <p className="subheading max-w-2xl mx-auto">
            Academic foundation in data development and network technologies
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="card-subtle hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{edu.type}</Badge>
                        <div className="flex items-center text-slate-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">{edu.year}</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{edu.degree}</h3>
                      <p className="text-slate-600 font-medium mb-3">{edu.institution}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {edu.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700">Key Areas:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.highlights.map((highlight, highlightIndex) => (
                        <Badge key={highlightIndex} variant="outline" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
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