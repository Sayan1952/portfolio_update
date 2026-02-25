import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code, Wrench, Database, Cpu, Microscope, FileText, Settings } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Python", "MATLAB", "JavaScript", "Fortran", "C/C++"],
    color: "from-orange-400 to-cyan-500"
  },
  {
    title: "Frameworks & Libraries",
    icon: Settings,
    skills: ["TensorFlow", "Keras", "PyTorch", "Express.js", "React.js", "Next.js", "React Native", "NumPy", "OpenCV", "Pandas", "Seaborn", "Matplotlib", "Dlib", "urllib"],
    color: "from-green-400 to-emerald-500"
  },
  {
    title: "CAD & Design Software",
    icon: Wrench,
    skills: ["SolidWorks", "Fusion360", "AutoCAD", "Keyshot", "Photoshop", "Illustrator", "Figma"],
    color: "from-purple-400 to-pink-500"
  },
  {
    title: "Simulation Software",
    icon: Microscope,
    skills: ["LAMMPS", "Ovito", "MATLAB", "Proteus"],
    color: "from-yellow-400 to-orange-500"
  },
  {
    title: "Robotics & Control Systems",
    icon: Cpu,
    skills: ["Arduino", "ESP32"],
    color: "from-red-400 to-pink-500"
  },
  {
    title: "Database & Tools",
    icon: Database,
    skills: ["MongoDB", "Firebase", "Jupyter Notebook", "Kaggle", "VS Code", "Git"],
    color: "from-indigo-400 to-amber-500"
  },
  {
    title: "Markup Languages",
    icon: FileText,
    skills: ["HTML", "LaTeX"],
    color: "from-teal-400 to-cyan-500"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Technical <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105 shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-white">
                      <div className={`p-2 bg-gradient-to-br ${category.color}/20 rounded-lg border border-current/30`}>
                        <IconComponent className="w-6 h-6 text-orange-400" />
                      </div>
                      <span className="text-lg">{category.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {/* Category Image Placeholder */}
                      {/* <div className="w-full h-32 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-sm font-semibold text-slate-400 shadow-lg mb-4">
                        {category.title} Tools
                      </div> */}
                      
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, skillIndex) => (
                          <Badge 
                            key={skillIndex}
                            variant="secondary" 
                            className="bg-slate-700/50 text-slate-200 border-slate-600 hover:bg-slate-600/50 transition-colors text-sm"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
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