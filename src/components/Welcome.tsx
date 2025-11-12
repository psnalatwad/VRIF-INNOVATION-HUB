
const Welcome = () => {
  return (
    <section id="home" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">Welcome to VRIF</h2>
      <p className="mb-4">VRIF (Visvesvaraya Research and Innovation Foundation) is a pioneering initiative by Visvesvaraya Technological University, Belagavi, dedicated to fostering research, innovation, and industry-academia collaboration.</p>
      <p className="mb-8">Our foundation provides state-of-the-art facilities, mentorship programs, and funding opportunities to nurture the next generation of innovators and entrepreneurs from VTU's vast network of colleges across Karnataka.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://belagaviinfra.co.in/wp-content/uploads/2021/03/images-2021-03-08T065851.538-1.jpeg" 
              alt="Incubation Center"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-2">Incubation Center</h3>
            <p>Supporting startups with infrastructure, mentorship, and funding to transform ideas into viable businesses.</p>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://www.aiet.org.in/wp-content/uploads/2019/11/VTU.jpg" 
              alt="Research Lab"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-2">Research Labs</h3>
            <p>Advanced research facilities for faculty and students to work on cutting-edge technologies.</p>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTpF9EGQ2OMTg0FjzflU6_R50pWsTBiI1MTQ&s" 
              alt="Industry Collaboration"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-2">Industry Partnerships</h3>
            <p>Bridging the gap between academia and industry through collaborative projects and internships.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
