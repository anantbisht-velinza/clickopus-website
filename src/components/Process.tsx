import { Search, PenTool, Rocket, BarChart3 } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: Search,
      title: 'Discover',
      description: 'Deep-dive analysis of your market, competitors, and growth opportunities.',
      color: 'coral'
    },
    {
      icon: PenTool,
      title: 'Plan',
      description: 'Strategic roadmap with clear timelines, budgets, and success metrics.',
      color: 'emerald'
    },
    {
      icon: Rocket,
      title: 'Launch',
      description: 'Execute campaigns with precision timing and optimized creative assets.',
      color: 'amber'
    },
    {
      icon: BarChart3,
      title: 'Optimize',
      description: 'Continuous testing and refinement to maximize performance and ROI.',
      color: 'coral'
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Our proven <span className="text-coral">4-step process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From initial analysis to ongoing optimization, we follow a systematic approach 
            that delivers consistent, measurable results.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center group">
                  {/* Step Number & Icon */}
                  <div className="relative mb-6">
                    <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full border-4 border-background ${
                      step.color === 'coral' ? 'bg-coral' :
                      step.color === 'emerald' ? 'bg-emerald' :
                      step.color === 'amber' ? 'bg-amber' :
                      'bg-coral'
                    } group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    
                    {/* Step Number */}
                    <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full border-2 border-background ${
                      step.color === 'coral' ? 'bg-coral/20 text-coral' :
                      step.color === 'emerald' ? 'bg-emerald/20 text-emerald' :
                      step.color === 'amber' ? 'bg-amber/20 text-amber' :
                      'bg-coral/20 text-coral'
                    } flex items-center justify-center text-sm font-bold`}>
                      {index + 1}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-16 p-8 bg-surface rounded-xl border border-border">
          <p className="text-muted-foreground text-lg">
            <span className="font-semibold text-foreground">Timeline:</span> Most clients see 
            significant improvements within 30-60 days, with breakthrough results by month 3.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Process;