
import { useState, useEffect } from 'react';
import { Home, Info, FolderTree, Images, Mail, Edit } from 'lucide-react';

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`bg-primary flex justify-center flex-wrap py-4 sticky top-0 z-50 transition-all duration-300 ${isSticky ? 'shadow-lg' : ''}`}>
      {[
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'about', icon: Info, label: 'About' },
        { id: 'programs', icon: FolderTree, label: 'Programs' },
        { id: 'gallery', icon: Images, label: 'Gallery' },
        { id: 'contact', icon: Mail, label: 'Contact' },
        { id: 'apply', icon: Edit, label: 'Apply' },
      ].map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => scrollToSection(id)}
          className="text-white px-6 py-2 font-semibold hover:bg-secondary transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
        >
          <Icon size={20} />
          {label}
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
