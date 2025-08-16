import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Trophy, Calendar } from "lucide-react";

export default function Volunteer() {
  const activities = [
    {
      role: "English Club Leader",
      organization: "Happiness Center Club",
      period: "2021–Present",
      type: "Leadership",
      description: "Lead weekly English conversation sessions, organize cultural exchange events, and mentor community members in language development.",
      impact: "Helped 50+ community members improve their English skills",
      skills: ["Leadership", "Communication", "Event Planning", "Mentoring"]
    },
    {
      role: "Football Team Captain",
      organization: "ASSO – MSF Community Association",
      period: "2022–2024",
      type: "Sports Leadership",
      description: "Captain of the MSF community football team, organizing training sessions, managing team coordination, and fostering team spirit.",
      impact: "Led team to community championship and improved team cohesion",
      skills: ["Team Leadership", "Coordination", "Sports Management", "Motivation"]
    }
  ];

  return (
    <section id="volunteer" className="section bg-slate-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Community <span className="text-blue-600">Involvement</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Giving back to the community through leadership, education, and sports
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-start mb-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      {activity.type === 'Leadership' ? (
                        <Users className="w-8 h-8 text-blue-600" />
                      ) : (
                        <Trophy className="w-8 h-8 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{activity.role}</h3>
                      <p className="text-slate-600 font-medium mb-2">{activity.organization}</p>
                      <div className="flex items-center text-slate-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span className="text-sm font-medium">{activity.period}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {activity.description}
                  </p>
                  
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                    <h4 className="text-sm font-semibold text-orange-800 mb-1 flex items-center">
                      <Trophy className="w-4 h-4 mr-1" />
                      Impact
                    </h4>
                    <p className="text-sm text-orange-700">{activity.impact}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-700">Skills Developed:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                          {skill}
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