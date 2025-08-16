import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Database, 
  GitBranch, 
  Network, 
  Shield, 
  Code, 
  Server 
} from "lucide-react";

export default function Skills() {
  const skills = [
    {
      name: "Python",
      icon: Code,
      color: "from-blue-500 to-blue-600",
      description: "Data development, automation, and backend solutions",
      proficiency: 90
    },
    {
      name: "SQL",
      icon: Database,
      color: "from-green-500 to-green-600",
      description: "Database design, optimization, and data analysis",
      proficiency: 85
    },
    {
      name: "Git/GitHub",
      icon: GitBranch,
      color: "from-orange-500 to-orange-600",
      description: "Version control, collaboration, and DevOps practices",
      proficiency: 80
    },
    {
      name: "Cisco",
      icon: Network,
      color: "from-blue-600 to-blue-700",
      description: "Network configuration, routing, switching",
      proficiency: 75
    },
    {
      name: "FortiGate",
      icon: Shield,
      color: "from-red-500 to-red-600",
      description: "Firewall configuration, security policies",
      proficiency: 70
    },
    {
      name: "MS SQL",
      icon: Server,
      color: "from-purple-500 to-purple-600",
      description: "Server management, database administration",
      proficiency: 80
    }
  ];

  return (
    <section id="skills" className="section bg-slate-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Technical <span className="text-blue-600">Skills</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            A comprehensive toolkit of technologies and frameworks I use to build robust, scalable solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="flex items-start mb-6">
                    <div className={`w-14 h-14 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform`}>
                      <skill.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{skill.name}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{skill.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-700">Proficiency</span>
                      <span className="text-sm font-bold text-blue-600">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-blue-600 h-2.5 rounded-full"
                      ></motion.div>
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