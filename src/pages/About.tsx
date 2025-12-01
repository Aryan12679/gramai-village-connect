import { Database, Brain, Cloud, Layers } from "lucide-react";

const About = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About GramAI OS
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A unified AI platform transforming rural India through software-only solutions. From data collection to village-level impact, we power the entire smart village ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* What is GramAI OS */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              What is GramAI OS?
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                GramAI OS is not just an app – it's a complete AI operating system designed specifically for smart villages. It's a software-only platform that unifies fragmented rural services into a single, intelligent ecosystem.
              </p>
              <p>
                Unlike traditional rural development programs that rely on physical infrastructure, GramAI OS leverages existing data and AI to deliver immediate impact. It connects farmers, citizens, government officials, health workers, and employers on one platform.
              </p>
              <p>
                Our mission is to ensure that every village in India has access to the same quality of governance, healthcare, economic opportunities, and civic services as urban areas – powered entirely by artificial intelligence and data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Layer Architecture */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              The GramAI OS Architecture
            </h2>
            <p className="text-lg text-muted-foreground">
              Three intelligent layers working together
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto grid gap-8">
            {[
              {
                layer: "Data Layer",
                icon: Database,
                color: "primary",
                description: "Aggregates data from government databases, weather APIs, market prices, satellite imagery, health records, and citizen inputs to create a comprehensive village data foundation."
              },
              {
                layer: "AI Engine Layer",
                icon: Brain,
                color: "secondary",
                description: "Processes data using machine learning models for prediction, optimization, and decision support. Includes time-series forecasting, graph neural networks, reinforcement learning, and large language models."
              },
              {
                layer: "Application Layer",
                icon: Cloud,
                color: "accent",
                description: "Delivers insights through intuitive interfaces for different personas – from simple mobile apps for farmers to comprehensive dashboards for district officials."
              }
            ].map((layer, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start space-x-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-lg bg-${layer.color}/10 flex items-center justify-center`}>
                    <layer.icon className={`text-${layer.color}`} size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {layer.layer}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              From Data to Impact
            </h2>
            <p className="text-lg text-muted-foreground">
              Our end-to-end workflow
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Connecting Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
              
              <div className="space-y-12">
                {[
                  {
                    step: "1. Data Collection",
                    description: "Aggregate data from government APIs, weather services, market prices, satellite imagery, and citizen inputs"
                  },
                  {
                    step: "2. AI Modeling",
                    description: "Train machine learning models for predictions, recommendations, and anomaly detection across all modules"
                  },
                  {
                    step: "3. Decision Dashboards",
                    description: "Transform AI insights into actionable dashboards tailored for farmers, officials, and health workers"
                  },
                  {
                    step: "4. Village-Level Impact",
                    description: "Measure outcomes: improved incomes, faster grievance resolution, early disease detection, and job placements"
                  }
                ].map((item, index) => (
                  <div key={index} className="relative flex items-start space-x-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl z-10">
                      {index + 1}
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {item.step}
                      </h3>
                      <p className="text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Every village in India deserves world-class governance, healthcare, economic opportunities, and civic services. GramAI OS makes this vision a reality through the power of artificial intelligence – no massive infrastructure required, just smart software and data.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
