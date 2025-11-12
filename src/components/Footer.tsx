
import { MapPin, Phone, Mail, Clock, AtSign } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-dark to-accent text-white mt-10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-2xl font-bold flex items-center gap-2 mb-4">
              <AtSign className="text-secondary" />
              VRIF
            </div>
            <p className="mb-4 text-gray-300">
              Visvesvaraya Research and Innovation Foundation, established by VTU to promote innovation, research and entrepreneurship among engineering students and faculty.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'linkedin', 'instagram', 'youtube'].map((social) => (
                <a 
                  key={social}
                  href="#" 
                  className="bg-white/10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-secondary hover:-translate-y-1"
                >
                  <i className={`fab fa-${social === 'linkedin' ? 'linkedin-in' : social}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 pb-2 border-b border-secondary inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: '#home', label: 'Home' },
                { href: '#about', label: 'About VRIF' },
                { href: '#programs', label: 'Programs' },
                { href: '#gallery', label: 'Gallery' },
                { href: '#contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href} 
                    className="text-gray-300 hover:text-secondary transition-all duration-200 flex items-center gap-2 hover:translate-x-1"
                  >
                    <i className="fas fa-chevron-right text-xs"></i>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4 pb-2 border-b border-secondary inline-block">
              Contact Info
            </h3>
            <div className="space-y-3 text-gray-300">
              <p className="flex gap-3">
                <MapPin className="text-secondary flex-shrink-0" size={18} />
                <span>VTU Campus, Jnana Sangama, Belagavi - 590018</span>
              </p>
              <p className="flex gap-3">
                <Phone className="text-secondary flex-shrink-0" size={18} />
                <span>+91 831 249 8100</span>
              </p>
              <p className="flex gap-3">
                <Mail className="text-secondary flex-shrink-0" size={18} />
                <span>vrif@vtu.ac.in</span>
              </p>
              <p className="flex gap-3">
                <Clock className="text-secondary flex-shrink-0" size={18} />
                <span>Mon-Fri: 9:00 AM - 5:00 PM</span>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="text-center py-4 border-t border-white/10 text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Visvesvaraya Research and Innovation Foundation. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
