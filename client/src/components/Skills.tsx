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
      description: "Data analysis, automation, web development"
    },
    {
      name: "SQL",
      icon: Database,
      color: "from-green-500 to-green-600",
      description: "Database design, queries, optimization"
    },
    {
      name: "Git/GitHub",
      icon: GitBranch,
      color: "from-orange-500 to-orange-600",
      description: "Version control, collaboration, CI/CD"
    },
    {
      name: "Cisco",
      icon: Network,
      color: "from-blue-600 to-blue-700",
      description: "Network configuration, routing, switching"
    },
    {
      name: "FortiGate",
      icon: Shield,
      color: "from-red-500 to-red-600",
      description: "Firewall configuration, security policies"
    },
    {
      name: "MS SQL",
      icon: Server,
      color: "from-purple-500 to-purple-600",
      description: "Server management, database administration"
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
          <h2 className="heading text-slate-900 mb-4">Technical Skills</h2>
          <p className="subheading max-w-2xl mx-auto">
            Technologies and tools I work with to deliver exceptional solutions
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
              <Card className="card-subtle hover:shadow-xl transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-br ${skill.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <skill.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{skill.name}</h3>
                  <p className="text-slate-600">{skill.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}