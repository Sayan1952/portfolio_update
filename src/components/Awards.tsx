import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Rocket, Wrench, Brain, Smartphone, Search, Calendar } from 'lucide-react';

const awards = [
  {
    title: "NASA Space Apps Challenge",
    achievement: "Regional Champion & Global Nominee",
    date: "Oct 2021",
    icon: Rocket,
    color: "from-yellow-400 to-orange-500",
    logo: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQnUQzkqBAU9kehRJ_N4Ej2sHEaXwqD2NvbVnuRWA4T7d88hOVkUe-1szkfiAQIAF_AzcBrYPLkLfQYSZ2Dw7rlNB2POcKIJ943YSTUxRw" // 🔹 square logo
  },
  {
    title: "ICMERE 2021 CAD Competition",
    achievement: "Winner",
    date: "Dec 2021",
    icon: Wrench,
    color: "from-orange-400 to-cyan-500",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/CUET_Vector_Logo.svg/800px-CUET_Vector_Logo.svg.png"
  },
  {
    title: "Data Science with Python (ASRRO)",
    achievement: "Winner",
    date: "Mar 2021",
    icon: Brain,
    color: "from-green-400 to-emerald-500",
    logo: "/asrro.jpg"
  },
  {
    title: "React Native Development Sprint (ASRRO)",
    achievement: "Winner",
    date: "Nov 2021",
    icon: Smartphone,
    color: "from-purple-400 to-pink-500",
    logo: "/asrro.jpg"
  },
  {
    title: "Insight: Break The Vault (RMA)",
    achievement: "Runner-Up",
    date: "Oct 2020",
    icon: Search,
    color: "from-indigo-400 to-amber-500",
    logo: "/RMA Logo Transparent.png"
  }
];

export default function Awards() {
  return (
    <section id="awards" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Awards & <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-orange-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((award, index) => {
              const IconComponent = award.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 shadow-xl group">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="w-24 h-24 mx-auto bg-slate-700 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                        {award.logo ? (
                          <img src={award.logo} alt={award.title} className="h-full object-cover" />
                        ) : (
                          <span className="text-xs text-slate-400">Logo</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        {/* <div className={`p-3 bg-gradient-to-br ${award.color}/20 rounded-lg border border-current/30`}>
                          <IconComponent className={`w-6 h-6 bg-gradient-to-br ${award.color} bg-clip-text text-transparent`} />
                        </div> */}
                        <Badge variant="outline" className="border-slate-600 text-slate-400">
                          <Calendar className="w-3 h-3 mr-1" />
                          {award.date}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-semibold text-white group-hover:text-orange-300 transition-colors">
                          {award.title}
                        </h3>
                        <Badge 
                          variant="secondary" 
                          className={`bg-gradient-to-r ${award.color}/20 text-white border-current/30`}
                        >
                          <Trophy className="w-3 h-3 mr-1" />
                          {award.achievement}
                        </Badge>
                      </div>
                      
                      {/* 🔹 Square Logo Placeholder */}
                      
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
