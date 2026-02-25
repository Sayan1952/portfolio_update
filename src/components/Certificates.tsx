import { Card, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

const certificates = [
  {
    title: "Certified SOLIDWORKS Associate (CSWA)",
    issuer: "Dassault Systèmes",
    logo: "/cswa.jpg",
    link: "https://cv.virtualtester.com/qr/?b=SLDWRKS&i=C-5R96LNY7B4"
  },
  {
    title: "Certified SOLIDWORKS Professional – Advanced (CSWPA)",
    issuer: "Dassault Systèmes",
    logo: "/cswpa.jpg",
    link: "https://cv.virtualtester.com/qr/?b=SLDWRKS&i=C-W5QKUT978E"
  },
  {
    title: "Python Data Structures",
    issuer: "University of Michigan (Coursera)",
    logo: "/CourseraPyStruct.jpg",
    link: "https://coursera.org/share/33d6dfe5bb6dd0f773b361dc608fa678"
  },
  {
    title: "Using Python to Access Web Data",
    issuer: "University of Michigan (Coursera)",
    logo: "/CourseraPyWeb.jpg",
    link: "https://coursera.org/share/1d5546e4d483dc4b8b56e2f974e02f76"
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Professional <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Certificates</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {certificates.map((cert, index) => (
              <Card
                key={index}
                className="bg-slate-700/30 border-slate-600 hover:bg-slate-700/50 transition-all duration-300 shadow-xl text-center"
              >
                <CardContent className="p-6 flex flex-col items-center space-y-4">
                  {/* 🔹 Logo */}
                  <div className=" bg-white rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                    {cert.logo ? (
                      <img
                        src={cert.logo}
                        alt={`${cert.title} Logo`}
                        className="h-full object-cover"
                      />
                    ) : (
                      <Award className="w-10 h-10 text-slate-400" />
                    )}
                  </div>

                  {/* 🔹 Title */}
                  <h4 className="text-lg font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                    {cert.title}
                  </h4>

                  {/* 🔹 Issuer */}
                  <p className="text-slate-300 text-sm">{cert.issuer}</p>

                  {/* 🔹 View Credential */}
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 text-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg shadow hover:from-orange-600 hover:to-amber-600 transition-all duration-300"
                    >
                      View Credential
                    </a>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
