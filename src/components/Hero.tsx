import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github, Linkedin, Mail, Phone, MapPin, GraduationCap, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-2">
          {/* Profile Image Placeholder */}
          <div className="mx-auto w-32 h-32 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full flex items-center justify-center shadow-2xl">
            <img src="/me2.jpg" alt="" className='rounded-full '/>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold pb-3 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent animate-in slide-in-from-bottom-8 duration-1000">
              Sayan Paul
            </h1>
            
            <div className="flex flex-wrap justify-center gap-2 animate-in slide-in-from-bottom-8 duration-1000 delay-200">
              <Badge variant="secondary" className="bg-slate-700/50 text-orange-300 border-orange-500/30">
                <GraduationCap className="w-4 h-4 mr-1" />
                Mechanical Engineering Graduate
              </Badge>
              <Badge variant="secondary" className="bg-slate-700/50 text-amber-300 border-amber-500/30">
                Researcher
              </Badge>
              <Badge variant="secondary" className="bg-slate-700/50 text-yellow-300 border-yellow-500/30">
                AI/ML Enthusiast
              </Badge>
            </div>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom-8 duration-1000 delay-300">
  Mechanical Engineering Graduate passionate about 
  <span className="text-orange-400 font-semibold"> Robotics</span>, 
  <span className="text-amber-400 font-semibold"> Computational Materials Science</span>, and 
  <span className="text-yellow-400 font-semibold"> Additive Manufacturing</span>
</p>

            
            <div className="flex flex-wrap justify-center items-center gap-4 text-slate-400 pb-4 animate-in slide-in-from-bottom-8 duration-1000 delay-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Chittagong, Bangladesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+880-1521536527</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 animate-in slide-in-from-bottom-8 duration-1000 delay-500">
            <Button 
              size="lg" 
              className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open('mailto:sayanpaul1952@gmail.com')}
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
              onClick={() => window.open('https://www.linkedin.com/in/sayan-p-40ab2291/', '_blank')}
            >
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
              onClick={() => window.open('https://github.com/Sayan1952', '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
          </div>
          <div className='pt-2'>
            <Button 
              variant="outline" 
              size="lg"
              className="border-slate-600 text-orange-500 hover:bg-slate-700 hover:text-white transition-all duration-300"
              onClick={() => window.open('https://drive.google.com/file/d/1bAQpQ6TdU2rKxMkxxMxH0MfbPcvzPWtX/view?usp=sharing', '_blank')}
            >
              <Download className="w-5 h-5 mr-2 text-orange-600" />
              Download My CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}