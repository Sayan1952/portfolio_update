import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Microscope, Brain, ExternalLink, User, Calendar } from 'lucide-react';

const researchProjects = [
  {
    title: "An Atomistic Study of the Tensile Deformation of Carbon Nanotube-Polyethylene Terephthalate Composite",
    supervisor: "Dr. Abu Shadat Muhammad Sayem",
    duration: "July 2024 - June 2025",
    description: "This study investigates the tensile deformation of Carbon Nanotube–Polyethylene Terephthalate (CNT–PET) nanocomposites using molecular dynamics simulations. A CNT–PET unit cell was constructed in BIOVIA Materials Studio and subjected to uniaxial tensile loading in LAMMPS. The results revealed that increasing CNT volume fraction enhances the Young's modulus of the composite, highlighting the reinforcing effect of CNTs on the PET matrix. These findings demonstrate the potential of CNT–PET nanocomposites for lightweight, high-strength applications in automotive, aerospace, and advanced structural materials.",
    status: "https://drive.google.com/file/d/1xU__pSEIPL0XpFs0ssaoajEDw5tm2YFS/view?usp=sharing",
    statusName: "Thesis Book Link",
    icon: Microscope,
    tags: ["Molecular Dynamics", "LAMMPS", "Materials Science", "Nanocomposites"],
    image: "/thesis.png"
  },
  {
    title: "Emo-Former: Text-Independent Speech Emotion Recognition using Hybrid Transformer-CNN Model",
    supervisor: "Dr. Nursadul Mamun",
    duration: "August 2024 - October 2024",
    description: "Speech Emotion Recognition (SER) is a key area of research in Human-Computer Interaction (HCI), aimed at improving machine understanding of human emotions. This study introduces EmoFormer, a hybrid model combining Convolutional Neural Networks (CNNs) with Transformer encoders to enhance emotion recognition from speech, particularly in speaker-independent datasets. Trained and tested using the Expressive Anechoic Recordings of Speech (EARS) dataset by META, the model utilized MFCCs and x-vectors for feature extraction. EmoFormer achieved an accuracy of 90 percent in recognizing five emotions, and was successfully scaled to map emotions from 5 up to 23 categories, demonstrating the model's robustness across varying levels of complexity.",
    status: "https://arxiv.org/abs/2501.12682",
    statusName: "Paper Link (arXiv)",
    icon: Brain,
    tags: ["Machine Learning", "Transformers", "CNN", "Speech Processing", "HCI"],
    image: "/emoformer.png"
  }
  
];

export default function Research() {
  return (
    <section id="research" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Research <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="space-y-12">
            {researchProjects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 shadow-xl">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-lg border border-orange-500/30">
                        <IconComponent className="w-8 h-8 text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl md:text-2xl text-white mb-2 leading-tight">
                          {project.title}
                        </CardTitle>
                        <div className="flex flex-wrap gap-4 text-slate-300 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-yellow-400" />
                            <span>Supervisor: {project.supervisor}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-amber-400" />
                            <span>{project.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid lg:grid-cols-3 gap-6">
                      {/* Research Image Placeholder */}
                      <div className="lg:col-span-1">
                        <div className="w-full h-48 bg-gradient-to-br from-slate-700 to-slate-600 rounded-lg flex items-center justify-center text-lg font-semibold text-slate-400 shadow-lg">
                          <img src={project.image} alt="" className='rounded-lg h-48 w-full' />
                        </div>
                      </div>
                      
                      <div className="lg:col-span-2 space-y-4">
                        <p className="text-slate-300 leading-relaxed text-justify">
                          {project.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, tagIndex) => (
                            <Badge 
                              key={tagIndex}
                              variant="secondary" 
                              className="bg-slate-700/50 text-orange-300 border-orange-500/30"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between pt-4">
                          <Badge 
                            variant="outline" 
                            className="border-green-500/50 text-yellow-400 bg-green-500/10"
                          >
                            Status: <a href={project.status}>{project.statusName}</a>
                          </Badge>
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                          ><a href={project.status} rel="noopener noreferrer" target="_blank">View Details</a>
                            
                          </Button>
                        </div>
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