
const Programs = () => {
  return (
    <section id="programs" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">Our Programs</h2>
      <p className="mb-8">VRIF offers a wide range of programs designed to enhance technical skills, foster innovation, and promote entrepreneurship among students and faculty:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://online.vtu.ac.in/uploads/minor_degree/1690178373-jWBuE6b6Gt.jpg" 
              alt="Technical Workshops"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Technical Workshops</h3>
            <ul className="space-y-2">
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">AI & Machine Learning</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">IoT and Embedded Systems</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Cloud Computing</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Blockchain Technology</li>
            </ul>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://i0.wp.com/belagaviinfra.co.in/wp-content/uploads/2022/03/IMG-20220306-WA0000.jpg?fit=1024%2C768&ssl=1" 
              alt="Innovation Challenges"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Innovation Challenges</h3>
            <ul className="space-y-2">
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Annual Hackathon</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Smart India Hackathon</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Industry Problem Solving</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Social Innovation Contests</li>
            </ul>
          </div>
        </div>
        
        <div className="card bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
          <div className="h-48 overflow-hidden">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw3RXxcoRYCY7zx6gzaqmdAtUpcBUvQr_Oug&s" 
              alt="Startup Programs"
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold text-primary mb-3">Startup Programs</h3>
            <ul className="space-y-2">
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Pre-incubation Support</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Seed Funding</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Mentorship Network</li>
              <li className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-secondary">Investor Connect</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
