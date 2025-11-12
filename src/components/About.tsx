
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">About VRIF</h2>
      <p className="mb-4">Established as a Section 8 company by Visvesvaraya Technological University, VRIF serves as the nodal agency for promoting innovation and entrepreneurship among engineering students and faculty across Karnataka.</p>
      <p className="mb-6">Located in the heart of VTU's main campus in Belagavi, VRIF offers:</p>
      
      <ul className="space-y-3">
        {[
          'Hands-on experience with cutting-edge technologies',
          'Value-added education programs beyond the curriculum',
          'Industry-relevant skill development workshops',
          'Mentorship from industry experts and successful entrepreneurs',
          'Funding opportunities for promising research projects',
          'Incubation support for student startups'
        ].map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle className="text-secondary mr-2 flex-shrink-0 mt-1" size={18} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default About;
