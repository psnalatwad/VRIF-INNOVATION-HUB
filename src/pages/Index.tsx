
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Welcome from '@/components/Welcome';
import About from '@/components/About';
import Programs from '@/components/Programs';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import ApplicationForm from '@/components/ApplicationForm';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections
    document.querySelectorAll('section').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-light">
      <header className="relative bg-gradient-to-r from-dark to-accent text-white text-center py-16 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://vtu.ac.in/wp-content/uploads/2022/03/vtu-campus.jpg')] bg-center bg-cover opacity-20 z-0" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in">
            VRIF - Visvesvaraya Research and Innovation Foundation
          </h1>
          <p className="text-xl max-w-3xl mx-auto animate-fade-in">
            Empowering Innovation, Research, and Entrepreneurship at VTU Belagavi
          </p>
        </div>
      </header>

      <Navbar />
      <Hero />
      <Welcome />
      <About />
      <Programs />
      <Gallery />
      <Contact />
      <ApplicationForm />
      <Footer />
    </div>
  );
};

export default Index;
