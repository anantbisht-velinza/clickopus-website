import { Card } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const TrustSignals = () => {
  const clientLogos = [
    { name: 'TechCorp', logo: 'TC' },
    { name: 'GrowthLab', logo: 'GL' },
    { name: 'ScaleUp', logo: 'SU' },
    { name: 'Innovate', logo: 'IN' },
    { name: 'NextGen', logo: 'NG' },
    { name: 'FutureBiz', logo: 'FB' }
  ];

  const testimonials = [
    {
      text: "Clickopus transformed our ad performance. ROAS went from 2.1x to 6.3x in just 3 months.",
      author: "Sarah Chen",
      role: "Marketing Director, TechCorp",
      rating: 6
    },
    {
      text: "Finally, an agency that actually understands performance marketing. Our CPA dropped by 60%.",
      author: "Raj Patel",
      role: "Founder, GrowthLab",
      rating: 6
    },
    {
      text: "The social media management is outstanding. Our engagement increased by 300% in 2 months.",
      author: "Maria Rodriguez",
      role: "Brand Manager, ScaleUp",
      rating: 6
    },
    {
      text: "Their creative studio produces scroll-stopping ads. Conversion rates went up 45% immediately.",
      author: "David Kim",
      role: "CMO, Innovate",
      rating: 6
    },
    {
      text: "Best website redesign we've ever had. Page speed improved 80% and leads doubled.",
      author: "Jessica Thompson",
      role: "CEO, NextGen",
      rating: 6
    },
    {
      text: "Data-driven approach that actually works. We can finally see clear ROI on every campaign.",
      author: "Michael Brown",
      role: "Marketing Head, FutureBiz",
      rating: 6
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-background via-surface/50 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Client Logos */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-coral/10 rounded-full mb-6">
            <p className="text-coral font-medium text-sm">
              Trusted by 100+ growing businesses
            </p>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center justify-items-center">
            {clientLogos.map((client, index) => (
              <div 
                key={index}
                className="relative flex items-center justify-center w-20 h-20 bg-gradient-to-br from-card to-surface rounded-2xl border border-border/50 hover:shadow-lg hover:border-coral/30 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-coral/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative font-heading font-bold text-lg text-muted-foreground group-hover:text-coral transition-colors z-10">
                  {client.logo}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl font-heading font-bold text-coral mb-2">47%</div>
            <div className="text-muted-foreground">Average CPA Reduction</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-heading font-bold text-emerald mb-2">3.2x</div>
            <div className="text-muted-foreground">Average ROAS Lift</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-heading font-bold text-amber mb-2">50K+</div>
            <div className="text-muted-foreground">Leads Delivered</div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 card-hover border border-border">
              <div className="flex items-start space-x-4">
                <Quote className="w-8 h-8 text-coral flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-foreground mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <div className="font-medium text-foreground">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber text-amber" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;