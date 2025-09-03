import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="py-20 bg-gradient-coral text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJtMzYgMzQgNi0xIDEtNmgtMnYxaDJsLTEgNS02IDFoLTJ2MWgyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Let's grow Clicks into Customers
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Ready to scale your business with performance-driven marketing? 
            Get a custom proposal and see how we can accelerate your growth.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                variant="secondary" 
                size="lg" 
                className="bg-transparent text-coral hover:bg-white/10 hover:text-coral group min-w-[200px] border border-white/30"
              >
                Get a Proposal
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
            
            <a 
              href="https://wa.me/919910774419?text=Hey%20there,%20I%20want%20to%20book%20one%20call." 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white/30 text-white hover:bg-white/10 min-w-[200px]"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Book a Call
              </Button>
            </a>
          </div>
          
          {/* Contact Options */}
          <div className="space-y-4">
            <p className="text-white/80 text-sm">
              Or reach out directly:
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              {/* Phone Numbers */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">WhatsApp: +91 99107 74419</span>
                </a>
                <a 
                  href="https://wa.me/918447688880?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-white hover:text-white/80 transition-colors group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">WhatsApp: +91 84476 88880</span>
                </a>
              </div>
            </div>
          </div>
          
          {/* Guarantee/Promise */}
          <div className="mt-12 p-6 bg-white/10 rounded-xl border border-white/20 max-w-2xl mx-auto">
            <p className="text-white/90 font-medium">
              🚀 <strong>Start now</strong> — Free strategy session included with every proposal
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;