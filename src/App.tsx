import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Research from './components/Research';
import Projects from './components/Projects';
import Awards from './components/Awards';
import Leadership from './components/Leadership';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certificates from './components/Certificates';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <div className="min-h-screen bg-slate-900">
        <Navigation />
        <main>
          <section id="home">
            <Hero />
          </section>
          <About />
          <Education />
          <Research />
          <Projects />
          <Awards />
          <Leadership />
          <Skills />
          <Certificates/>
          <Contact />
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
