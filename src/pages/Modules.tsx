import { ModuleCard } from "@/components/ModuleCard";
import { Network, TrendingUp, Bot, Activity, Briefcase, MessageSquare } from "lucide-react";

const Modules = () => {
  const modules = [
    {
      title: "AI Village Digital Twin",
      description: "Create a complete digital replica of your village with real-time simulations, risk forecasts, and policy impact analysis. Visualize every aspect from crop health to infrastructure gaps.",
      icon: Network,
      link: "/modules/digital-twin",
    },
    {
      title: "Autonomous Farmer Profit Engine",
      description: "Transform farming into precision agriculture with AI-driven crop recommendations, income projections, market timing advice, and personalized farm management strategies.",
      icon: TrendingUp,
      link: "/modules/farmer-profit",
    },
    {
      title: "CivicGPT - AI Government Officer",
      description: "Your 24/7 AI assistant for government schemes, automatic form filling, eligibility checking, application tracking, and corruption detection. Simplifying bureaucracy for every citizen.",
      icon: Bot,
      link: "/modules/civic-gpt",
    },
    {
      title: "Rural Disease Prediction Grid",
      description: "Early warning system that predicts disease outbreaks before they happen. Get actionable health alerts, risk maps, and intervention recommendations for health workers.",
      icon: Activity,
      link: "/modules/health-grid",
    },
    {
      title: "Skill Genome & Job Mapper",
      description: "Map every villager's skills to employment opportunities. AI-powered career guidance, training recommendations, and direct connections to local and remote job markets.",
      icon: Briefcase,
      link: "/modules/skill-mapper",
    },
    {
      title: "Smart Village Grievance System",
      description: "Complete grievance management from registration to resolution. Track complaints, monitor SLAs, escalate issues, and measure citizen satisfaction with full transparency.",
      icon: MessageSquare,
      link: "/grievance",
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              AI Modules
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Six comprehensive AI engines working together to transform rural governance, agriculture, health, skills, and civic services
            </p>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ModuleCard {...module} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How They Work Together */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Integrated Intelligence
            </h2>
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Unified Data Flow</h3>
                <p className="text-muted-foreground">
                  All modules share data seamlessly. Grievances about water shortages inform the Digital Twin, which updates risk forecasts. Farmer income data feeds into employment recommendations in the Skill Mapper.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Cross-Module Insights</h3>
                <p className="text-muted-foreground">
                  The Disease Prediction Grid alerts health workers, who log interventions that update the Digital Twin. CivicGPT helps farmers access schemes that improve their Profit Engine outcomes.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-3">Continuous Learning</h3>
                <p className="text-muted-foreground">
                  Every interaction across all modules trains the AI. The more villages use GramAI OS, the smarter and more accurate every module becomes for everyone.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Modules;
