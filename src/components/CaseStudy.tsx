import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Users, Target } from 'lucide-react';

const CaseStudy = () => {
  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Real results, <span className="text-coral">real impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how we've helped businesses like yours achieve breakthrough growth
          </p>
        </div>

        {/* Featured Case Study */}
        <Card className="border border-border overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Problem & Approach */}
            <div className="lg:col-span-2 p-8 lg:p-12">
              <div className="space-y-8">
                {/* Company Badge */}
                <div className="inline-flex items-center space-x-2 bg-emerald/10 text-emerald px-4 py-2 rounded-full text-sm font-medium">
                  <Target className="w-4 h-4" />
                  <span>E-commerce Success Story</span>
                </div>

                {/* Problem */}
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                    Challenge: Scaling Beyond Facebook Ads Plateau
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    TechCorp's Facebook ads hit a plateau at ₹2.5L monthly revenue. 
                    Their cost per acquisition was climbing while ROAS was declining. 
                    They needed a comprehensive strategy to break through growth barriers.
                  </p>
                </div>

                {/* Approach */}
                <div>
                  <h4 className="font-heading text-xl font-semibold text-foreground mb-3">
                    Our Approach
                  </h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-coral rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-muted-foreground">Expanded to Google Ads and YouTube for broader reach</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-coral rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-muted-foreground">Implemented advanced audience segmentation and retargeting</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-coral rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-muted-foreground">Created high-converting landing pages for each campaign</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-coral rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-muted-foreground">Optimized creative assets with data-driven A/B testing</span>
                    </li>
                  </ul>
                </div>

                {/* CTA */}
                <div>
                  <Button variant="outline" className="group">
                    See More Results
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-gradient-coral text-white p-8 lg:p-12 flex items-center">
              <div className="space-y-8 w-full">
                <div className="text-center">
                  <h4 className="font-heading text-xl font-semibold mb-2">Results in 6 Months</h4>
                  <p className="text-white/80">From plateau to explosive growth</p>
                </div>

                {/* Key Metric - Highlighted */}
                <div className="text-center bg-white/10 rounded-xl p-6">
                  <div className="flex items-center justify-center mb-2">
                    <TrendingUp className="w-6 h-6 mr-2" />
                    <span className="text-sm font-medium">Revenue Growth</span>
                  </div>
                  <div className="text-4xl font-heading font-bold mb-1">287%</div>
                  <div className="text-white/80">₹2.5L → ₹9.7L monthly</div>
                </div>

                {/* Additional Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-heading font-bold">6.3x</div>
                    <div className="text-sm text-white/80">ROAS</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-heading font-bold">-54%</div>
                    <div className="text-sm text-white/80">CPA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-heading font-bold">+180%</div>
                    <div className="text-sm text-white/80">Leads</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-heading font-bold">3.2x</div>
                    <div className="text-sm text-white/80">Conversion Rate</div>
                  </div>
                </div>

                {/* Quote */}
                <blockquote className="text-center border-l-4 border-white/30 pl-4">
                  <p className="text-sm italic text-white/90">
                    "Clickopus didn't just improve our ads - they transformed our entire growth strategy."
                  </p>
                  <cite className="text-xs text-white/70 not-italic mt-2 block">
                    - Sarah Chen, Marketing Director
                  </cite>
                </blockquote>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CaseStudy;