import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Target, 
  Users, 
  Palette, 
  Globe, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Facebook,
  Search,
  Youtube,
  Calendar,
  Brush,
  Video,
  Code,
  TrendingUp
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Performance Ads',
      description: 'Precision-targeted campaigns across Meta, Google, and YouTube that convert browsers into buyers with measurable ROI.',
      subServices: [
        {
          icon: Facebook,
          name: 'Meta Ads (Facebook & Instagram)',
          description: 'Advanced targeting and creative testing to reduce CPA and increase ROAS',
          deliverables: [
            'Campaign strategy & setup',
            'Audience research & targeting',
            'Creative testing & optimization',
            'Conversion tracking & attribution',
            'Automated bid management',
            'Performance reporting'
          ],
          outcomes: 'Reduced CPA by 40-60%, Increased ROAS by 2-4x'
        },
        {
          icon: Search,
          name: 'Google Ads',
          description: 'Capture high-intent searches with optimized campaigns across Search, Shopping, and Display',
          deliverables: [
            'Keyword research & strategy',
            'Search campaign optimization',
            'Performance Max campaigns',
            'Shopping campaign setup',
            'Landing page optimization',
            'Conversion tracking'
          ],
          outcomes: 'More qualified leads, Higher conversion rates, Lower cost per acquisition'
        },
        {
          icon: Youtube,
          name: 'YouTube Ads',
          description: 'Video marketing funnels that build awareness and drive conversions at scale',
          deliverables: [
            'Video ad strategy',
            'Creative development guidance',
            'Audience targeting',
            'Campaign optimization',
            'Performance analysis',
            'Remarketing setup'
          ],
          outcomes: 'Efficient awareness-to-action conversion path, Expanded reach and engagement'
        }
      ]
    },
    {
      icon: Users,
      title: 'Social Media Management',
      description: 'Complete social presence management that builds brand authority and drives consistent engagement.',
      subServices: [
        {
          icon: Calendar,
          name: 'Content Strategy & Planning',
          description: 'Strategic content calendars aligned with your business goals and audience interests',
          deliverables: [
            'Content strategy development',
            'Editorial calendar planning',
            'Hashtag research & strategy',
            'Content themes & pillars',
            'Publishing schedule optimization',
            'Cross-platform coordination'
          ],
          outcomes: 'Consistent brand presence, Increased engagement rates, Better audience growth'
        }
      ]
    },
    {
      icon: Palette,
      title: 'Creative Studio',
      description: 'Scroll-stopping visuals and videos that capture attention and drive action across all platforms.',
      subServices: [
        {
          icon: Brush,
          name: 'Graphic Design',
          description: 'Eye-catching visuals optimized for each platform and campaign objective',
          deliverables: [
            'Ad creative design',
            'Social media graphics',
            'Brand asset creation',
            'Carousel designs',
            'Story templates',
            'Print materials'
          ],
          outcomes: 'Higher click-through rates, Better brand recognition, Improved ad performance'
        },
        {
          icon: Video,
          name: 'Video Editing',
          description: 'Professional video content that engages audiences and drives conversions',
          deliverables: [
            'Ad video production',
            'Social media videos',
            'Reels & Shorts editing',
            'UGC content editing',
            'Motion graphics',
            'Video optimization'
          ],
          outcomes: 'Increased engagement, Better storytelling, Higher conversion rates'
        }
      ]
    },
    {
      icon: Globe,
      title: 'Websites',
      description: 'High-converting websites designed for performance, user experience, and search engine visibility.',
      subServices: [
        {
          icon: Code,
          name: 'Web Design & Development',
          description: 'Custom websites built for conversions with focus on speed and user experience',
          deliverables: [
            'Custom website design',
            'Responsive development',
            'Performance optimization',
            'SEO implementation',
            'Analytics setup',
            'Ongoing maintenance'
          ],
          outcomes: 'Faster loading pages, Higher conversion rates, Better search rankings'
        }
      ]
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Clear insights and data-driven strategies that turn performance data into actionable growth opportunities.',
      subServices: [
        {
          icon: TrendingUp,
          name: 'Performance Tracking & Insights',
          description: 'Comprehensive analytics setup and regular reporting for data-driven decisions',
          deliverables: [
            'Analytics setup & configuration',
            'Custom dashboard creation',
            'Performance reporting',
            'Conversion tracking',
            'ROI analysis',
            'Growth recommendations'
          ],
          outcomes: 'Clear performance visibility, Faster optimization cycles, Better ROI'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-warm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Complete <span className="text-coral">growth solutions</span> for modern businesses
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                From strategy to execution, we provide everything you need to scale your business 
                through performance marketing, creative excellence, and data-driven optimization.
              </p>
              <a 
                href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal%3F" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="default" size="lg" className="btn-coral-hover">
                  Get Custom Proposal
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Services Sections */}
        <div className="space-y-20 py-20">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;
            return (
              <section key={index} className={index % 2 === 0 ? 'bg-background' : 'bg-surface'}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                  {/* Service Header */}
                  <div className="text-center mb-16">
                    <div className="inline-flex p-4 bg-coral/10 rounded-2xl mb-6">
                      <ServiceIcon className="w-12 h-12 text-coral" />
                    </div>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                      {service.title}
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                      {service.description}
                    </p>
                  </div>

                  {/* Sub-services */}
                  <div className="space-y-12">
                    {service.subServices.map((subService, subIndex) => {
                      const SubIcon = subService.icon;
                      return (
                        <Card key={subIndex} className="border border-border overflow-hidden">
                          <CardContent className="p-0">
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                              {/* Service Info */}
                              <div className="lg:col-span-2 p-8 lg:p-12">
                                <div className="flex items-start space-x-4 mb-6">
                                  <div className="flex-shrink-0 p-3 bg-emerald/10 rounded-xl">
                                    <SubIcon className="w-6 h-6 text-emerald" />
                                  </div>
                                  <div>
                                    <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
                                      {subService.name}
                                    </h3>
                                    <p className="text-muted-foreground text-lg leading-relaxed">
                                      {subService.description}
                                    </p>
                                  </div>
                                </div>

                                {/* What's Included */}
                                <div className="mb-8">
                                  <h4 className="font-heading font-semibold text-foreground mb-4">
                                    What's Included:
                                  </h4>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {subService.deliverables.map((deliverable, deliverableIndex) => (
                                      <div key={deliverableIndex} className="flex items-center space-x-3">
                                        <CheckCircle className="w-5 h-5 text-emerald flex-shrink-0" />
                                        <span className="text-muted-foreground">{deliverable}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* CTA */}
                                <a 
                                  href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal%3F" 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                >
                                  <Button variant="outline" className="group">
                                    Get Proposal for {subService.name}
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                  </Button>
                                </a>
                              </div>

                              {/* Outcomes */}
                              <div className="bg-surface lg:bg-gradient-emerald lg:text-white p-8 lg:p-12 flex items-center">
                                <div className="w-full">
                                  <h4 className="font-heading text-xl font-semibold mb-4 text-foreground lg:text-white">
                                    Expected Outcomes
                                  </h4>
                                  <p className="text-muted-foreground lg:text-white/90 leading-relaxed mb-6">
                                    {subService.outcomes}
                                  </p>
                                  
                                  {/* Mini testimonial - placeholder */}
                                  <blockquote className="border-l-4 border-emerald lg:border-white/30 pl-4">
                                    <p className="text-sm italic text-muted-foreground lg:text-white/90">
                                      "Results exceeded our expectations - saw improvement within the first month."
                                    </p>
                                    <cite className="text-xs text-muted-foreground/80 lg:text-white/70 not-italic mt-2 block">
                                      - Client Review
                                    </cite>
                                  </blockquote>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <section className="py-20 bg-gradient-coral text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
              Ready to accelerate your growth?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Get a custom proposal tailored to your business needs and growth goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal%3F" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="lg" className="bg-white text-coral hover:bg-white/90 hover:text-coral">
                  Get Custom Proposal
                </Button>
              </a>
              <a 
                href="https://wa.me/919910774419?text=Hey%20there,%20I%20want%20to%20book%20one%20call." 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
                  Schedule Consultation
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;