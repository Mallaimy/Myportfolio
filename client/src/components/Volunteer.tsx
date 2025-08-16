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
          <h2 className="heading text-slate-900 mb-4">Community Involvement</h2>
          <p className="subheading max-w-2xl mx-auto">
            Giving back to the community through leadership and volunteer activities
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
              <Card className="card-subtle hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-8">
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      {activity.type === 'Leadership' ? (
                        <Users className="w-6 h-6 text-green-600" />
                      ) : (
                        <Trophy className="w-6 h-6 text-green-600" />
                      )}
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{activity.type}</Badge>
                        <div className="flex items-center text-slate-500">
                          <Calendar className="w-4 h-4 mr-1" />
                          <span className="text-sm font-medium">{activity.period}</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{activity.role}</h3>
                      <p className="text-slate-600 font-medium mb-3">{activity.organization}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {activity.description}
                  </p>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <h4 className="text-sm font-semibold text-green-800 mb-1">Impact:</h4>
                    <p className="text-sm text-green-700">{activity.impact}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-700">Skills Developed:</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline" className="text-xs">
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