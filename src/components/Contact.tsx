
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="container mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-primary mb-6">Contact VRIF</h2>
      <p className="mb-8">Get in touch with us for more information about our programs and initiatives:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-light p-6 rounded-lg flex items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:bg-white">
          <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
            <MapPin size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary mb-2">Address</h3>
            <p className="text-gray-600">
              Visvesvaraya Technological University<br />
              "Jnana Sangama", Belagavi - 590018<br />
              Karnataka, India
            </p>
          </div>
        </div>
        
        <div className="bg-light p-6 rounded-lg flex items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:bg-white">
          <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
            <Phone size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary mb-2">Phone</h3>
            <p>
              <a href="tel:+918312498100" className="text-gray-600 hover:text-secondary transition-colors">+91 831 249 8100</a><br />
              <a href="tel:+918312498101" className="text-gray-600 hover:text-secondary transition-colors">+91 831 249 8101</a>
            </p>
          </div>
        </div>
        
        <div className="bg-light p-6 rounded-lg flex items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:bg-white">
          <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0">
            <Mail size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary mb-2">Email</h3>
            <p>
              <a href="mailto:vrif@vtu.ac.in" className="text-gray-600 hover:text-secondary transition-colors">vrif@vtu.ac.in</a><br />
              <a href="mailto:re@vtu.ac.in" className="text-gray-600 hover:text-secondary transition-colors">re@vtu.ac.in</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
