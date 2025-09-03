import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, MessageCircle } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-coral rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">C</span>
            </div>
            <span className="font-heading text-xl font-bold text-foreground">
              Clickopus
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-coral' 
                  : 'text-foreground hover:text-coral'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/services') 
                  ? 'text-coral' 
                  : 'text-foreground hover:text-coral'
              }`}
            >
              Services
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/about') 
                  ? 'text-coral' 
                  : 'text-foreground hover:text-coral'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-emerald hover:text-emerald/80 transition-colors group"
            >
              <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium">WhatsApp</span>
            </a>
            <a 
              href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="default" className="btn-coral-hover">
                Get Proposal
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-coral transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg">
            <nav className="flex flex-col space-y-4 p-6">
              <Link 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-200 ${
                  isActive('/') 
                    ? 'text-coral' 
                    : 'text-foreground hover:text-coral'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/services" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-200 ${
                  isActive('/services') 
                    ? 'text-coral' 
                    : 'text-foreground hover:text-coral'
                }`}
              >
                Services
              </Link>
              <Link 
                to="/about" 
                onClick={() => setIsMenuOpen(false)}
                className={`font-medium transition-colors duration-200 ${
                  isActive('/about') 
                    ? 'text-coral' 
                    : 'text-foreground hover:text-coral'
                }`}
              >
                About
              </Link>
              <div className="pt-4 border-t border-border">
                <a 
                  href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-emerald hover:text-emerald/80 transition-colors mb-4 group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">WhatsApp</span>
                </a>
                <a 
                  href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="default" className="w-full btn-coral-hover">
                    Get Proposal
                  </Button>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;