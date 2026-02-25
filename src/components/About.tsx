import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Microscope, Cpu, Cog, Building, Wrench, Calculator } from 'lucide-react';

const researchInterests = [
  { name: "Robotics", icon: Cpu },
  { name: "Machine Learning", icon: Brain },
  { name: "Additive Manufacturing", icon: Building },
  { name: "Mechanical Design", icon: Cog },
  { name: "Mechanics of Material", icon: Wrench },
  { name: "Atomistic Simulations", icon: Microscope },
  { name: "Computational Mechanics", icon: Calculator }
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image Placeholder */}
            <div className="space-y-6">
              <div className="w-full h-96 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center text-6xl font-bold text-slate-400 shadow-2xl">
                <img src="/me.jpg" alt="" className='rounded-lg' />
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white flex justify-center text-center pt-5 sm:pt-0">Passionate Researcher & Engineer</h3>
                <p className="text-slate-300 text-lg leading-relaxed text-center sm:text-left">
                  I am a recent Mechanical Engineering graduate from Chittagong University of Engineering and Technology, driven by a strong passion for advancing robotics and intelligent autonomous systems. My interests lie in developing smart robotic platforms that integrate machine learning, computational modeling, and advanced mechanical design to solve complex real-world challenges.
                </p>
                <p className="text-slate-300 text-lg leading-relaxed text-center sm:text-left">
                  My research integrates mechanical engineering fundamentals with computational techniques to design intelligent robotic systems. I am particularly interested in machine learning–driven control, autonomous navigation, and additive manufacturing for next-generation robotic platforms, aiming to develop adaptive and efficient robotic solutions.
                </p>
              
              </div>
              
              <Card className="bg-slate-800/50 border-orange-400">
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-4 flex justify-center bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">Research Interests</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {researchInterests.map((interest, index) => {
                      const IconComponent = interest.icon;
                      return (
                        <Badge 
                          key={index}
                          variant="secondary" 
                          className="bg-slate-700/50 text-slate-200 border-slate-600 hover:bg-orange-600/50 transition-colors p-3 justify-start"
                        >
                          <IconComponent className="w-4 h-4 mr-2 text-orange-400" />
                          {interest.name}
                        </Badge>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}