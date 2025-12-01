import { Card } from "@/components/ui/card";
import { Target, Heart, Leaf, GraduationCap, TrendingUp, Building, Scale, Globe } from "lucide-react";

const Impact = () => {
  const sdgs = [
    {
      number: "1",
      title: "No Poverty",
      icon: Target,
      description: "Farmer Profit Engine increases agricultural income by 40% through AI-optimized crop selection and market timing",
      metrics: ["40% income increase", "Reduced distress selling"]
    },
    {
      number: "2",
      title: "Zero Hunger",
      icon: Leaf,
      description: "Predictive agriculture and crop recommendations ensure food security and optimal yield",
      metrics: ["25% yield improvement", "Better food availability"]
    },
    {
      number: "3",
      title: "Good Health",
      icon: Heart,
      description: "Disease Prediction Grid enables early detection and intervention, reducing outbreak severity by 80%",
      metrics: ["80% early detection", "Faster health response"]
    },
    {
      number: "4",
      title: "Quality Education",
      icon: GraduationCap,
      description: "Skill Genome identifies learning gaps and recommends personalized training pathways",
      metrics: ["2x skill matching", "Better career outcomes"]
    },
    {
      number: "8",
      title: "Decent Work",
      icon: TrendingUp,
      description: "Job Mapper connects rural talent to employment, reducing unemployment and migration",
      metrics: ["50% more job placements", "Reduced migration"]
    },
    {
      number: "11",
      title: "Sustainable Cities",
      icon: Building,
      description: "Smart Grievance System and Digital Twin optimize infrastructure and resource allocation",
      metrics: ["65% faster resolution", "Better planning"]
    },
    {
      number: "16",
      title: "Peace & Justice",
      icon: Scale,
      description: "CivicGPT and transparent grievance tracking reduce corruption and improve governance",
      metrics: ["Full transparency", "Corruption detection"]
    },
    {
      number: "17",
      title: "Partnerships",
      icon: Globe,
      description: "Platform enables collaboration between government, NGOs, private sector, and citizens",
      metrics: ["Multi-stakeholder", "Shared data"]
    }
  ];

  const successStories = [
    {
      village: "Dharampur, Maharashtra",
      impact: "Reduced grievance resolution time from 45 days to 7 days",
      metric: "84% improvement"
    },
    {
      village: "Kalyanpur, Uttar Pradesh",
      impact: "Farmer income increased by ₹45,000/year through optimized crop selection",
      metric: "45% income boost"
    },
    {
      village: "Nandgaon, Gujarat",
      impact: "Dengue outbreak predicted 2 weeks early, preventing 200+ cases",
      metric: "80% reduction"
    },
    {
      village: "Ramnagar, Rajasthan",
      impact: "150 villagers connected to remote jobs through Skill Mapper",
      metric: "150 placements"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Impact & SDG Alignment
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              GramAI OS directly contributes to 8 United Nations Sustainable Development Goals, creating measurable impact across rural India
            </p>
          </div>
        </div>
      </section>

      {/* SDG Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sdgs.map((sdg, index) => (
              <Card
                key={index}
                className="p-6 border-border hover:border-primary/50 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <sdg.icon className="text-primary" size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground mb-1">SDG {sdg.number}</div>
                    <h3 className="font-bold text-foreground">{sdg.title}</h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{sdg.description}</p>
                <div className="space-y-1">
                  {sdg.metrics.map((metric, i) => (
                    <div key={i} className="text-xs bg-muted/50 rounded px-2 py-1 text-muted-foreground">
                      ✓ {metric}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Real Villages, Real Impact
            </h2>
            <p className="text-lg text-muted-foreground">
              Success stories from early adopters
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {successStories.map((story, index) => (
              <Card
                key={index}
                className="p-6 border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-lg text-foreground">{story.village}</h3>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">
                    {story.metric}
                  </div>
                </div>
                <p className="text-muted-foreground">{story.impact}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Measurable Outcomes
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "₹45K", label: "Avg. Annual Income Increase", sublabel: "per farmer household" },
              { value: "65%", label: "Faster Grievance Resolution", sublabel: "average time reduction" },
              { value: "80%", label: "Early Disease Detection", sublabel: "before outbreak" },
              { value: "2x", label: "Job Placement Success", sublabel: "vs traditional methods" },
              { value: "40%", label: "Crop Yield Improvement", sublabel: "with AI recommendations" },
              { value: "95%", label: "On-Time Service Delivery", sublabel: "SLA compliance" },
              { value: "4.2/5", label: "Citizen Satisfaction", sublabel: "average rating" },
              { value: "100%", label: "Transparency Score", sublabel: "full auditability" }
            ].map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{metric.value}</div>
                <div className="font-semibold text-foreground mb-1">{metric.label}</div>
                <div className="text-sm text-muted-foreground">{metric.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theory of Change */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Our Theory of Change
            </h2>
            <div className="space-y-6">
              {[
                {
                  stage: "Input",
                  description: "Data from government sources, weather APIs, satellite imagery, and citizen inputs"
                },
                {
                  stage: "Activities",
                  description: "AI models process data to generate predictions, recommendations, and alerts"
                },
                {
                  stage: "Outputs",
                  description: "Dashboards, mobile interfaces, and notifications delivered to all stakeholders"
                },
                {
                  stage: "Outcomes",
                  description: "Better decisions by farmers, officials, and citizens; faster service delivery"
                },
                {
                  stage: "Impact",
                  description: "Increased incomes, better health, stronger governance, and improved quality of life"
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-24 font-semibold text-primary">{item.stage}</div>
                  <div className="flex-1 bg-card border border-border rounded-lg p-4">
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
