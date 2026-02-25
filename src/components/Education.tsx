import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';

const relevantCoursework = [
  "Mechatronics", 
  "Operations Research",
  "Numerical Methods in Engineering",
  "Mechanics of Machinery and Vibration",
  "Machine Tools & Tools Engineering",
  "Engineering Metallurgy",
  "Measurement and Quality Control",
  "Engineering Mechanics",
  "Electronics and Microprocessor"
];

export default function Education() {
  return (
    <section id="education" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* University Image Placeholder */}
            <div className="space-y-6">
              <div className="w-full h-64 bg-gradient-to-br from-slate-700 to-slate-600 rounded-lg flex items-center justify-center text-4xl font-bold text-slate-400 shadow-2xl">
                <img src="https://upload.wikimedia.org/wikipedia/en/thumb/0/0e/CUET_Vector_Logo.svg/800px-CUET_Vector_Logo.svg.png" className='h-60' alt="" />
              </div>
              <Card className="bg-slate-700/50 border-slate-600">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-400" />
                    Academic Recognition
                  </h4>
                  <div className="space-y-3">
                    <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30 p-2">
                      University Technical Scholarship - 8 consecutive terms
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-8">
              <Card className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center text-2xl text-white">
                    <GraduationCap className="w-8 h-8 mr-3 text-orange-400" />
                    B.Sc. in Mechanical Engineering
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-orange-300">
                      Chittagong University of Engineering and Technology
                    </h3>
                    
                    <div className="flex flex-wrap gap-4 text-slate-300">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-400" />
                        <span>Chittagong, Bangladesh</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-yellow-400" />
                        <span>February 2020 – June 2025</span>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 p-4 rounded-lg border border-orange-500/30">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-semibold">CGPA:</span>
                        <Badge variant="secondary" className="bg-orange-500/20 text-orange-300 border-orange-500/30 text-lg px-3 py-1">
                          3.54/4.00
                        </Badge>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Relevant Coursework</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {relevantCoursework.map((course, index) => (
                        <Badge 
                          key={index}
                          variant="outline" 
                          className="border-slate-600 text-slate-300 hover:bg-slate-600/30 transition-colors p-2 text-sm"
                        >
                          {course}
                        </Badge>
                      ))}
                    </div>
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