
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-orange-900/20">
      <Navbar onAdminClick={() => {}} />
      
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="/lovable-uploads/c9bcd939-3a70-45ad-af96-bfd8e05b5dae.png" 
            alt="Snoepwinkel Rotterdam" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white">
              OVER ONS
            </h1>
            
            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-4">Onze Missie</h2>
                <p className="text-gray-300 leading-relaxed">
                  Wij zijn toegewijd aan het leveren van de hoogste kwaliteit producten 
                  aan onze gewaardeerde klanten. Onze expertise en toewijding zorgen voor 
                  een ongeëvenaarde ervaring.
                </p>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-4">Kwaliteit</h2>
                <p className="text-gray-300 leading-relaxed">
                  Elk product wordt zorgvuldig geselecteerd en getest om te voldoen aan 
                  onze strenge kwaliteitsnormen. Vertrouw op onze jarenlange ervaring 
                  in de branche.
                </p>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-4">Service</h2>
                <p className="text-gray-300 leading-relaxed">
                  Ons team staat 24/7 klaar om je te helpen met al je vragen. 
                  Discrete levering en uitstekende klantenservice zijn onze prioriteit.
                </p>
              </div>
              
              <div className="bg-black/50 p-6 rounded-lg border border-orange-500/30">
                <h2 className="text-2xl font-bold text-orange-400 mb-4">Vertrouwen</h2>
                <p className="text-gray-300 leading-relaxed">
                  Gebouwd op vertrouwen en betrouwbaarheid. Onze klanten komen altijd 
                  terug vanwege onze consistente kwaliteit en betrouwbare service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default About;
