import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { 
  Database, 
  GitBranch, 
  Network, 
  Shield, 
  Code, 
  Server,
  Cloud,
  Package
} from "lucide-react";
import type { Skill } from "@shared/schema";

// Icon mapping for skills
const iconMap: Record<string, any> = {
  Code: Code,
  Code2: Code,
  Database: Database,
  GitBranch: GitBranch,
  Network: Network,
  Shield: Shield,
  Server: Server,
  Cloud: Cloud,
  Package: Package,
};

// Color mapping for different categories
const categoryColors: Record<string, string> = {
  Cloud: "from-blue-500 to-blue-600",
  DevOps: "from-orange-500 to-orange-600",
  Frontend: "from-green-500 to-green-600",
  Backend: "from-purple-500 to-purple-600",
  Database: "from-indigo-500 to-indigo-600",
  Network: "from-red-500 to-red-600",
  'Data Science': "from-teal-500 to-teal-600",
  Security: "from-rose-500 to-rose-600",
  'AI Tools': "from-violet-500 to-violet-600",
};

export default function Skills() {
  const { data: skillsData, isLoading } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
  });

  if (isLoading) {
    return (
      <section id="skills" className="section bg-gray-50">
        <div className="container">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-600">Loading skills...</p>
          </div>
        </div>
      </section>
    );
  }

  // Group skills by category
  const groupedSkills = skillsData?.reduce((acc, skill) => {
    const category = skill.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push({
      name: skill.name,
      icon: iconMap[skill.icon || 'Code'] || Code,
      color: categoryColors[skill.category] || "from-gray-500 to-gray-600",
      description: skill.description || `${skill.category} expertise`,
      proficiency: skill.level,
      featured: skill.featured
    });
    return acc;
  }, {} as Record<string, any[]>) || {};

  // Define category order and display names
  const categoryDisplayNames: Record<string, string> = {
    'Cloud': 'Cloud & Infrastructure',
    'AI Tools': 'AI & Machine Learning Tools',
    'Data Science': 'Data Science & ML',
    'Database': 'Database Management', 
    'Backend': 'Backend Development',
    'DevOps': 'DevOps & Version Control',
    'Network': 'Network Administration',
    'Security': 'Security & Firewall'
  };

  const categoryOrder = ['Cloud', 'AI Tools', 'Data Science', 'Database', 'Backend', 'DevOps', 'Network', 'Security'];

  return (
    <section id="skills" className="section bg-gray-50">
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
            Specialized expertise across multiple technology domains
          </p>
        </motion.div>

        {categoryOrder.map((category) => {
          const skills = groupedSkills[category];
          if (!skills || skills.length === 0) return null;
          
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center mb-6">
                <div className={`w-1 h-8 bg-gradient-to-b ${categoryColors[category]} rounded-full mr-4`}></div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {categoryDisplayNames[category] || category}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-r from-slate-300 to-transparent ml-4"></div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border-0 shadow-sm hover:shadow-md transition-all duration-300 group">
                <CardContent className="p-2.5">
                  <div className="text-center mb-2">
                    <div className={`w-8 h-8 bg-gradient-to-br ${skill.color} rounded-lg flex items-center justify-center mx-auto mb-1.5 group-hover:scale-110 transition-transform`}>
                      <skill.icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1 leading-tight">{skill.name}</h3>
                    <p className="text-slate-600 text-xs leading-tight line-clamp-2 mb-2">{skill.description}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-slate-700">Level</span>
                      <span className="text-xs font-bold text-blue-600">{skill.proficiency}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.proficiency}%` }}
                        transition={{ duration: 1.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-blue-600 h-1 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}