import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Linkedin, Github, GraduationCap, Send } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "sayanpaul1952@gmail.com",
    link: "mailto:sayanpaul1952@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880-1521536527",
    link: "tel:+8801521536527"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chittagong, Bangladesh",
    link: null
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sayan Paul",
    link: "https://www.linkedin.com/in/sayan-p-40ab2291"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Sayan1952",
    link: "https://github.com/Sayan1952"
  },
  {
    icon: GraduationCap,
    label: "Google Scholar",
    value: "Sayan Paul",
    link: "https://scholar.google.com/citations?user=36gMW_YAAAAJ&hl=en&authuser=1"
  }
];



export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get In <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Touch</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
            <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
              I'm always interested in discussing research opportunities, collaborations, or potential projects. 
              Feel free to reach out!
            </p>
          </div>
          
          <div className="grid gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Contact Information</h3>
                <div className="grid lg:grid-cols-3 gap-4">
                  {contactInfo.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <Card key={index} className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-lg border border-orange-500/30">
                              <IconComponent className="w-5 h-5 text-orange-400" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-white font-medium">{item.label}</h4>
                              {item.link ? (
                                <a 
                                  href={item.link} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="text-orange-400 hover:text-orange-300 transition-colors"
                                >
                                  {item.value}
                                </a>
                              ) : (
                                <span className="text-slate-300">{item.value}</span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
              
              {/* Contact Image Placeholder */}
              <div className="space-y-8">
              
              
              {/* Call to Action */}
              <Card className="bg-gradient-to-r from-orange-500/20 to-amber-500/20 border-orange-500/30">
                <CardContent className="p-8 text-center">
                  <h4 className="text-xl font-bold text-gray-600 mb-4">Ready to Collaborate?</h4>
                  <p className="text-gray-400 mb-6">
                    Let's discuss how we can work together on exciting research projects and innovations.
                  </p>
                  <Button 
                    size="lg"
                    className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => window.open('mailto:sayanpaul1952@gmail.com?subject=Collaboration Opportunity', '_blank')}
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                </CardContent>
              </Card>
            </div>
              
            </div>
            
            {/* References */}
            
          </div>
        </div>
      </div>
    </section>
  );
}