import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle, TrendingUp, Users, Target } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-warm"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-coral/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-emerald/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              <span>Performance-First Marketing</span>
            </div>
            
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Scale revenue with{' '}
                <span className="text-coral">performance-first</span>{' '}
                ads and spotless social presence
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Clickopus plans, launches, and optimizes Meta, Google, and YouTube campaigns 
                while managing content, design, and web — so growth stays consistent.
              </p>
            </div>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="default" 
                  size="lg" 
                  className="btn-coral-hover group"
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
                  className="group border-coral text-coral hover:bg-coral hover:text-white"
                >
                  <MessageCircle className="mr-2 w-5 h-5" />
                  Book a Call
                </Button>
              </a>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center sm:text-left">
                <div className="font-heading text-2xl font-bold text-coral">47%</div>
                <div className="text-sm text-muted-foreground">Avg CPA Reduction</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="font-heading text-2xl font-bold text-emerald">3.2x</div>
                <div className="text-sm text-muted-foreground">ROAS Lift</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="font-heading text-2xl font-bold text-amber">50K+</div>
                <div className="text-sm text-muted-foreground">Leads Delivered</div>
              </div>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <div className="relative z-10 bg-card rounded-2xl p-8 shadow-card border border-border">
              {/* Dashboard Preview */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-semibold text-foreground">Campaign Performance</h3>
                  <div className="flex items-center space-x-2 text-emerald">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-sm font-medium">+142%</span>
                  </div>
                </div>
                
                {/* Mock Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface rounded-lg p-4">
                    <div className="text-2xl font-bold text-coral">₹2.8L</div>
                    <div className="text-sm text-muted-foreground">Revenue</div>
                  </div>
                  <div className="bg-surface rounded-lg p-4">
                    <div className="text-2xl font-bold text-emerald">4.7x</div>
                    <div className="text-sm text-muted-foreground">ROAS</div>
                  </div>
                  <div className="bg-surface rounded-lg p-4">
                    <div className="text-2xl font-bold text-amber">1,247</div>
                    <div className="text-sm text-muted-foreground">Leads</div>
                  </div>
                  <div className="bg-surface rounded-lg p-4">
                    <div className="text-2xl font-bold text-foreground">₹89</div>
                    <div className="text-sm text-muted-foreground">Cost/Lead</div>
                  </div>
                </div>
                
                {/* Progress Bars */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Meta Ads</span>
                      <span>87%</span>
                    </div>
                    <div className="w-full bg-surface rounded-full h-2">
                      <div className="bg-gradient-coral h-2 rounded-full" style={{ width: '87%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Google Ads</span>
                      <span>73%</span>
                    </div>
                    <div className="w-full bg-surface rounded-full h-2">
                      <div className="bg-gradient-emerald h-2 rounded-full" style={{ width: '73%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-emerald text-white p-3 rounded-xl shadow-lg">
              <Users className="w-6 h-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-amber text-white p-3 rounded-xl shadow-lg">
              <Target className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;