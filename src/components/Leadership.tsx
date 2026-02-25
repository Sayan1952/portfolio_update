import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Crown, Zap, Music, Building, Calendar, MapPin } from 'lucide-react';

const leadershipRoles = [
  {
    position: "President",
    organization: "Robo Mechatronics Association Bangladesh (RMA)",
    icon: Crown,
    color: "from-yellow-400 to-orange-500",
    logo: "/RMA Logo Transparent.png"
  },
  {
    position: "Vice President (Research & Development)",
    organization: "CUET CAD Society",
    icon: Zap,
    color: "from-orange-400 to-cyan-500",
    logo: "/cadsociety.jpg"
  },
  {
    position: "Design & Simulation Secretary",
    organization: "CUET Automobile & Mobility Society",
    icon: Building,
    color: "from-green-400 to-emerald-500",
    logo: "/cams.jpg"
  },
  {
    position: "Joint Music Secretary",
    organization: "Joyoddhoney, CUET",
    icon: Music,
    color: "from-purple-400 to-pink-500",
    logo: "/jd.png"
  }
];

const technicalExperience = [
  {
    title: "Industrial Attachment at Coats Bangladesh Ltd.",
    duration: "23rd February, 2025 – 13th March, 2025",
    description: [
      "Learned plant operations and audited SOP (Standard Operating Procedure) compliance for quality standards.",
      "Built a comprehensive QNA database to track and improve worker performance."
    ],
    image: "/coats.jpg"
  },
  {
    title: "Industrial Visit at Transcom Beverages Ltd.",
    duration: "23rd August, 2022 – 30th August, 2022",
    description: [
      "Studied automated production systems, including injection and blow molding processes related to the course 'Production Process'.",
      "Learned sensor-based quality control methods for sorting accepted and rejected bottles."
    ],
    image: "/transcom.jfif"
  },
  {
    title: "Technical Visit at Bibiyana 1200 MW CCPP",
    duration: "5th May, 2021 – 22nd May, 2021",
    description: [
      "Studied gas and steam turbine operation, flue gas integration, and thermodynamic processes.",
      "Inspected and analyzed key mechanical components: economizers, pre-heaters, superheaters, and ETP systems."
    ],
    image: "/bibiyana.jpg"
  }
];

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Leadership & <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-12">
            {/* Leadership Roles */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                <Users className="w-8 h-8 mr-3 text-orange-400" />
                Leadership Roles
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {leadershipRoles.map((role, index) => {
                  const IconComponent = role.icon;
                  return (
                    <Card
  key={index}
  className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 shadow-xl text-center"
>
  <CardContent className="p-6 flex flex-col items-center space-y-4">
    {/* 🔹 Square Logo at Top */}
    <div className="w-32 h-32 bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
      {role.logo ? (
        <img
          src={role.logo}
          alt={`${role.organization} Logo`}
          className="h-full object-cover"
        />
      ) : (
        <span className="text-xs text-slate-400">Logo</span>
      )}
    </div>

    {/* 🔹 Title (e.g., President) */}
    <h4 className="text-xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
      {role.position}
    </h4>

    {/* 🔹 Organization / Club */}
    <p className="text-slate-300 text-md font-semibold">
      {role.organization}
    </p>
  </CardContent>
</Card>

                  );
                })}
              </div>
            </div>
            
            {/* Technical Experience */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-8 flex items-center">
                <Building className="w-8 h-8 mr-3 text-yellow-400" />
                Technical Experience
              </h3>
              <div className="space-y-6">
                {technicalExperience.map((experience, index) => (
                  <Card key={index} className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl text-white flex items-start justify-between">
                        <span>{experience.title}</span>
                        <Badge variant="outline" className="border-slate-600 text-slate-400">
                          <Calendar className="w-3 h-3 mr-1" />
                          {experience.duration}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid lg:grid-cols-3 gap-6">
                        {/* Experience Image Placeholder */}
                        <div className="lg:col-span-1">
                          <div className="h-full bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-sm font-semibold text-slate-400 shadow-lg">
                            <img src={experience.image} alt={experience.image} className="h-48 w-full rounded-lg" />
                          </div>
                        </div>
                        
                        <div className="lg:col-span-2">
                          <ul className="space-y-2">
                            {experience.description.map((item, itemIndex) => (
                              <li key={itemIndex} className="text-slate-300 flex items-start">
                                <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}