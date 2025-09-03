import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Users, 
  Palette, 
  Globe, 
  BarChart3, 
  ArrowRight 
} from 'lucide-react';

const ServicesPreview = () => {
  const services = [
    {
      icon: Target,
      title: 'Paid Ads',
      description: 'Meta, Google & YouTube campaigns that convert browsers into buyers.',
      features: ['Meta Ads (FB/IG)', 'Google Ads', 'YouTube Ads'],
      color: 'coral'
    },
    {
      icon: Users,
      title: 'Social Media Management',
      description: 'Consistent brand presence with engaging content and community growth.',
      features: ['Content Planning', 'Community Management', 'Growth Strategy'],
      color: 'emerald'
    },
    {
      icon: Palette,
      title: 'Creative Studio',
      description: 'Scroll-stopping visuals and videos that capture attention and drive action.',
      features: ['Graphic Design', 'Video Editing', 'Brand Assets'],
      color: 'amber'
    },
    {
      icon: Globe,
      title: 'Websites',
      description: 'High-converting websites optimized for performance and user experience.',
      features: ['Web Design', 'Development', 'Optimization'],
      color: 'coral'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Clear insights and data-driven strategies to accelerate your growth.',
      features: ['Performance Tracking', 'Custom Dashboards', 'Growth Insights'],
      color: 'emerald'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything you need to <span className="text-coral">scale faster</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From strategy to execution, we handle every aspect of your digital growth 
            so you can focus on running your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="card-hover border border-border group">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Icon */}
                    <div className={`inline-flex p-3 rounded-xl ${
                      service.color === 'coral' ? 'bg-coral/10' :
                      service.color === 'emerald' ? 'bg-emerald/10' :
                      'bg-amber/10'
                    }`}>
                      <IconComponent className={`w-6 h-6 ${
                        service.color === 'coral' ? 'text-coral' :
                        service.color === 'emerald' ? 'text-emerald' :
                        'text-amber'
                      }`} />
                    </div>
                    
                    {/* Content */}
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {service.description}
                      </p>
                    </div>
                    
                    {/* Features */}
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                          <div className={`w-1.5 h-1.5 rounded-full mr-3 ${
                            service.color === 'coral' ? 'bg-coral' :
                            service.color === 'emerald' ? 'bg-emerald' :
                            'bg-amber'
                          }`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/services">
            <Button variant="outline" size="lg" className="group">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;