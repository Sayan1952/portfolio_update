import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Cog, Settings, Bot, Factory, Leaf, Accessibility } from 'lucide-react';

const projects = [
  {
    title: "Design of a 4 DOF robot arm",
    link: "https://grabcad.com/library/4-dof-robot-arm-2",
    linkText: "GrabCad Link",
    description: "Designed a 4 DOF Robotic arm in SolidWorks that imitates a human upper arm and can move along x,y,z axis. This type of robotic hand nowadays used in high precision welding and metal additive manufacturing. A video of movement is available in grabcad",
    icon: Bot,
    tags: ["Robotics", "SolidWorks", "4 DOF", "Mechanical Design"],
    image: "https://d2t1xqejof9utc.cloudfront.net/screenshots/pics/0822c9fdea5e527faee57e5846557a65/original.JPG",
    projectType: ""
  },
  {
    title: "Tuning a PID Controller in Simulink",
    link: "https://github.com/Sayan1952/tuning-pid-in-simulink/",
    linkText: "GitHub Link",
    description: "As part of the Mechatronics course, we designed and implemented a simple closed-loop feedback system in Simulink using a PID controller, and tuned the kp (Proportional), ki (Integral), kd (derivative) parameters to achieve an optimum response. ",
    icon: Settings,
    tags: ["MATLAB", "Simulink", "Control Systems", "PID Controller"],
    image: "https://github.com/Sayan1952/tuning-pid-in-simulink/blob/main/Result.png?raw=true",
    projectType: "Academic"
  },
  {
    title: "Convertable Chair to Bed",
    linkText: "GrabCad Link",
    link: "https://grabcad.com/library/solar-powered-trash-crushing-machine-1",
    description: "Designed a convertible chair-to-bed mechanism integrating robotics and embedded systems with actuators, aimed at assisting paralyzed & semi-paralyzed individuals, currently under fabrication and supervised by Prof. Dr. ASM Sayem.",
    icon: Accessibility,
    tags: ["Biomedical Application", "SolidWorks", "Robotics","Hardware"],
    image: "/Demo Motion.gif",
    projectType: "Ongoing"
  },
  {
    title: "Industrial Iron Bar Bending Machine",
    linkText: "GrabCad Link",
    link: "https://grabcad.com/library/industrial-iron-bar-bending-machine-1",
    description: "Designed an iron bar bending machine to handle large bars, enabling easier loading and transport in industrial settings. The design consists of about 25 basic mechanical parts. Very common in Steel bar industry",
    icon: Factory,
    tags: ["Mechanical Design", "SolidWorks", "Industrial Design"],
    image: "https://d2t1xqejof9utc.cloudfront.net/screenshots/pics/5140fc768fc4d7a76751d5c15916dce5/large.JPG",
    projectType: ""
  },
  {
    title: "Solar Powered Trash Crushing Machine",
    linkText: "GrabCad Link",
    link: "https://grabcad.com/library/solar-powered-trash-crushing-machine-1",
    description: "Designed a smart trash disposal system powered by solar energy, integrating a dual-shaft counter-rotating shredder for efficient plastic waste crushing. Designed the complete system, from shredder mechanism to overall structure.",
    icon: Leaf,
    tags: ["Mechanical Design", "SolidWorks", "Industrial Design"],
    image: "https://d2t1xqejof9utc.cloudfront.net/screenshots/pics/45473cfa2ff4a0d982275bece5d69e56/large.PNG",

  },
  {
    title: "Reverse Engineering of Table Fan",
    link: "https://grabcad.com/library/table-fan-82",
    linkText: "GrabCad Link",
    description: "Reverse-engineered a conventional table fan by disassembling its components and performing precise dimensional analysis with calipers to create accurate 3D CAD models. This process provided insights into product design, material selection, and mass manufacturing principles.",
    icon: Cog,
    tags: ["CAD", "SolidWorks", "Reverse Engineering", "Product Design"],
    image: "https://d2t1xqejof9utc.cloudfront.net/screenshots/pics/72bc1f959f02b22e16b0774d6d81e7e2/large.jpg",
    projectType: "Academic"
  },

];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Academic <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <Card key={index} className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 hover:scale-105 shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="p-2 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-lg border border-orange-500/30">
                        <IconComponent className="w-6 h-6 text-orange-400" />
                      </div>
                      {project.projectType && (
                          <Badge className="border-orange-400 hover:bg-orange-700 text-white">
                           {project.projectType}
                                </Badge>
                               )}
                    </div>
                    <CardTitle className="text-lg text-white leading-tight">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Project Image Placeholder */}
                    <div className="w-full h-40 bg-white object-contain from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-sm font-semibold text-slate-400 shadow-lg">
                      <img src={project.image} alt="" className='h-40 rounded-lg'/>
                    </div>
                    
                    <p className="text-slate-300 text-sm leading-relaxed text-justify">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge 
                          key={tagIndex}
                          variant="secondary" 
                          className="bg-slate-600/50 text-slate-300 text-xs border-slate-500/30"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div>
                      <a href={project.link} rel="noopener noreferrer" target="_blank" className='mt-20' >
                        <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" /> {project.linkText}
                        </Button>
                      </a>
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