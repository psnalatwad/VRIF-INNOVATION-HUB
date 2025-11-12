
import { useState } from 'react';
import { Send } from 'lucide-react';

const ApplicationForm = () => {
  const [formStatus, setFormStatus] = useState('');
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real implementation, you would handle the form submission here
    setFormStatus('Application submitted successfully! We will contact you soon.');
    
    // Reset form
    (e.target as HTMLFormElement).reset();
    
    // Clear status message after 5 seconds
    setTimeout(() => {
      setFormStatus('');
    }, 5000);
  };

  return (
    <section id="apply" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">Apply for VRIF Programs</h2>
      <p className="mb-8">Fill out the form below to apply for our innovation and entrepreneurship programs:</p>
      
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
        <div className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-semibold text-primary mb-2">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block font-semibold text-primary mb-2">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block font-semibold text-primary mb-2">Mobile Number</label>
            <input 
              type="tel" 
              id="phone" 
              name="phone" 
              placeholder="+91 9876543210"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="college" className="block font-semibold text-primary mb-2">College/Organization</label>
            <input 
              type="text" 
              id="college" 
              name="college" 
              placeholder="Your college or organization"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <label htmlFor="program" className="block font-semibold text-primary mb-2">Select Program</label>
            <select 
              id="program" 
              name="program"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            >
              <option value="">-- Choose a Program --</option>
              <option value="Technical Workshop">Technical Workshop</option>
              <option value="Innovation Challenge">Innovation Challenge</option>
              <option value="Startup Incubation">Startup Incubation</option>
              <option value="Research Grant">Research Grant</option>
              <option value="Industry Project">Industry Project</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="message" className="block font-semibold text-primary mb-2">Why are you interested in this program?</label>
            <textarea 
              id="message" 
              name="message" 
              rows={4}
              placeholder="Describe your background and interests..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              required
            />
          </div>
          
          <div>
            <button 
              type="submit"
              className="bg-primary text-white px-6 py-3 rounded-md font-semibold flex items-center gap-2 hover:bg-secondary transition-colors hover:-translate-y-1 hover:shadow-lg"
            >
              <Send size={18} />
              Submit Application
            </button>
            {formStatus && (
              <p className="mt-4 font-semibold text-green-600">{formStatus}</p>
            )}
          </div>
        </div>
      </form>
    </section>
  );
};

export default ApplicationForm;
