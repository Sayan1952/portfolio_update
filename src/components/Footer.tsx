import { Badge } from '@/components/ui/badge';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-700">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Sayan Paul
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Mechanical Engineering Student passionate about advancing materials science through 
                computational methods and machine learning research.
              </p>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-slate-700/50 text-orange-300">
                  Researcher
                </Badge>
                <Badge variant="secondary" className="bg-slate-700/50 text-amber-300">
                  Engineer
                </Badge>
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {['About', 'Research', 'Projects', 'Awards', 'Skills', 'Contact'].map((link) => (
                  <a 
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-slate-400 hover:text-orange-400 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Connect</h4>
              <div className="flex gap-4">
                <a 
                  href="mailto:sayanpaul1952@gmail.com"
                  className="p-2 bg-slate-700/50 rounded-lg text-slate-400 hover:text-white hover:bg-slate-600/50 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a 
                  href="https://linkedin.com/in/sayan-paul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-700/50 rounded-lg text-slate-400 hover:text-white hover:bg-slate-600/50 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="https://github.com/Sayan1952"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-slate-700/50 rounded-lg text-slate-400 hover:text-white hover:bg-slate-600/50 transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 text-sm">
                © 2025 Sayan Paul. All rights reserved.
              </p>
              <p className="text-slate-400 text-sm flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-400" /> using React & Tailwind CSS
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}