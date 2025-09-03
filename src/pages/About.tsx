import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  Target, 
  Users, 
  Zap, 
  TrendingUp,
  Calendar,
  BarChart3,
  Globe,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Clarity',
      description: 'We believe in transparent communication and clear, measurable goals that align with your business objectives.'
    },
    {
      icon: Users,
      title: 'Ownership',
      description: 'Your success is our success. We take full ownership of results and are accountable for the growth we deliver.'
    },
    {
      icon: Zap,
      title: 'Speed',
      description: 'In the fast-paced digital world, we move quickly to capitalize on opportunities and optimize performance.'
    },
    {
      icon: TrendingUp,
      title: 'Results',
      description: 'Everything we do is focused on delivering measurable, sustainable growth for your business.'
    }
  ];

  const credentials = [
    { label: 'Years Active', value: '5+' },
    { label: 'Campaigns Launched', value: '500+' },
    { label: 'Industries Served', value: '25+' },
    { label: 'Client Retention', value: '92%' }
  ];

  const differentiators = [
    {
      title: 'Strategy-First Discovery',
      description: 'We start every partnership with deep market analysis and competitive research to build campaigns that win.'
    },
    {
      title: 'Test-and-Learn Roadmaps',
      description: 'Our systematic approach to testing ensures continuous improvement and breakthrough performance gains.'
    },
    {
      title: 'Transparent Reporting',
      description: 'Real-time dashboards and regular reviews keep you informed about every aspect of campaign performance.'
    },
    {
      title: 'In-House Creative Velocity',
      description: 'Our creative team works closely with performance data to produce assets that actually convert.'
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
                Growth made <span className="text-coral">effortless</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                We unify performance media, creative excellence, and content strategy 
                into one compounding system that delivers consistent, measurable growth.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Make growth effortless by unifying performance media, creative, and content 
                  into one compounding system.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Too many businesses struggle with fragmented marketing efforts—ads that don't 
                  align with content, creative that doesn't convert, and data that doesn't drive decisions. 
                  We solve this by creating integrated growth systems where every element works together 
                  to accelerate your success.
                </p>
              </div>
              
              <div className="space-y-6">
                {credentials.map((credential, index) => (
                  <div key={index} className="flex items-center justify-between p-6 bg-surface rounded-xl border border-border">
                    <span className="text-muted-foreground font-medium">{credential.label}</span>
                    <span className="font-heading text-2xl font-bold text-coral">{credential.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What We Do Differently */}
        <section className="py-20 bg-surface">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                What we do <span className="text-coral">differently</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our unique approach combines strategic thinking, creative excellence, 
                and performance optimization to deliver breakthrough results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {differentiators.map((item, index) => (
                <Card key={index} className="card-hover border border-border">
                  <CardContent className="p-8">
                    <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                  Leadership
                </h2>
                <p className="text-xl text-muted-foreground">
                  Meet the team behind your growth
                </p>
              </div>

              {/* Founder Profile - Placeholder */}
              <Card className="border border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                    <div className="bg-surface p-8 lg:p-12 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-coral rounded-full flex items-center justify-center">
                        <span className="text-4xl font-bold text-white">KB</span>
                      </div>
                    </div>
                    <div className="lg:col-span-2 p-8 lg:p-12">
                      <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                        Kritika Bisht
                      </h3>
                      <p className="text-coral font-medium mb-6">
                        Founder & CEO
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        With over 8 years in performance marketing and digital strategy, Kritika Bisht 
                        has helped hundreds of businesses scale through data-driven growth strategies. 
                        Previously leading digital marketing initiatives for Fortune 500 companies, 
                        she founded Clickopus to solve the fragmentation problem in digital marketing 
                        by creating unified, results-driven campaigns.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        "Growth isn't about doing more—it's about doing the right things in 
                        the right sequence. That's what we deliver for every client."
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-surface">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our <span className="text-coral">values</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const ValueIcon = value.icon;
                return (
                  <Card key={index} className="text-center card-hover border border-border">
                    <CardContent className="p-8">
                      <div className="inline-flex p-4 bg-coral/10 rounded-2xl mb-6">
                        <ValueIcon className="w-8 h-8 text-coral" />
                      </div>
                      <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                        {value.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Our <span className="text-coral">journey</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Building the future of performance marketing
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="space-y-4">
                  <div className="text-3xl font-heading font-bold text-coral">2019</div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">Founded</h3>
                  <p className="text-muted-foreground">
                    Started with a vision to unify fragmented marketing efforts
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="text-3xl font-heading font-bold text-emerald">500+</div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">Campaigns</h3>
                  <p className="text-muted-foreground">
                    Launched successful campaigns across 25+ industries
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="text-3xl font-heading font-bold text-amber">2024</div>
                  <h3 className="font-heading text-xl font-semibold text-foreground">Today</h3>
                  <p className="text-muted-foreground">
                    Leading performance marketing agency with proven results
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-coral text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">
              Ready to work with us?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help accelerate your business growth 
              with our proven performance marketing strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal%3F" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="lg" className="bg-white text-coral hover:bg-white/90 hover:text-coral group">
                  Start a Conversation
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a 
                href="https://velinza-ai.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                  Our parent company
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

export default About;