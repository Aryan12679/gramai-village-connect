import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ModuleCard } from "@/components/ModuleCard";
import { Network, TrendingUp, Bot, Activity, Briefcase, MessageSquare, Users, Building, Heart, GraduationCap } from "lucide-react";
import heroImage from "@/assets/hero-village.jpg";

const Home = () => {
  const modules = [
    {
      title: "AI Village Digital Twin",
      description: "Simulate and visualize your entire village ecosystem with real-time data and predictive analytics",
      icon: Network,
      link: "/modules/digital-twin",
    },
    {
      title: "Farmer Profit Engine",
      description: "Run your farm like a financial portfolio with AI-driven crop recommendations and income predictions",
      icon: TrendingUp,
      link: "/modules/farmer-profit",
    },
    {
      title: "CivicGPT - AI Officer",
      description: "Simplify government schemes, automate paperwork, and improve governance with AI assistance",
      icon: Bot,
      link: "/modules/civic-gpt",
    },
    {
      title: "Disease Prediction Grid",
      description: "Early warning system for health risks with outbreak predictions and action recommendations",
      icon: Activity,
      link: "/modules/health-grid",
    },
    {
      title: "Skill Genome & Job Mapper",
      description: "Map villagers' skills to future jobs with AI-powered career guidance and opportunities",
      icon: Briefcase,
      link: "/modules/skill-mapper",
    },
  ];

  const personas = [
    { icon: Users, label: "Villager / Citizen", color: "bg-primary/10 text-primary" },
    { icon: TrendingUp, label: "Farmer", color: "bg-secondary/10 text-secondary" },
    { icon: Building, label: "Panchayat Member", color: "bg-accent/10 text-accent" },
    { icon: Bot, label: "District Official", color: "bg-primary/10 text-primary" },
    { icon: Heart, label: "NGO / Health Worker", color: "bg-secondary/10 text-secondary" },
    { icon: GraduationCap, label: "Employer / MSME", color: "bg-accent/10 text-accent" },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium">
                AI Operating System for Smart Villages
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                GramAI OS
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed">
                Software-only AI platform that powers governance, farming, health, skills, and grievance redressal for every village
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/demo">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto">
                    Explore Live Demo
                  </Button>
                </Link>
                <Link to="/modules">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    View Features
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
              <img
                src={heroImage}
                alt="Smart village with AI connectivity"
                className="relative rounded-2xl shadow-2xl border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Pillars Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Five AI Engines, One Platform
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI modules designed to transform every aspect of village life
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <ModuleCard {...module} />
              </div>
            ))}
            <ModuleCard
              title="Smart Grievance System"
              description="End-to-end citizen grievance management with tracking, escalation, and analytics"
              icon={MessageSquare}
              link="/grievance"
            />
          </div>
        </div>
      </section>

      {/* Why GramAI OS Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">The Rural Challenge</h2>
              <ul className="space-y-4">
                {[
                  "Fragmented rural services with no unified platform",
                  "Unpredictable farm income and crop failures",
                  "Delayed grievance redressal and bureaucratic hurdles",
                  "Health crisis blind spots and late interventions",
                  "Skills mismatch between rural talent and job markets",
                ].map((problem, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center mt-0.5">
                      <span className="text-destructive text-sm">✗</span>
                    </div>
                    <span className="text-muted-foreground">{problem}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">The GramAI OS Solution</h2>
              <ul className="space-y-4">
                {[
                  "Single AI platform unifying all village services and data",
                  "Predictive farming with income optimization and risk management",
                  "Transparent, trackable grievance system with SLA monitoring",
                  "Early disease prediction with proactive health interventions",
                  "Skill mapping connecting rural talent to employment opportunities",
                ].map((solution, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                      <span className="text-primary text-sm">✓</span>
                    </div>
                    <span className="text-muted-foreground">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Who Uses GramAI OS */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Built for Everyone in the Village Ecosystem
            </h2>
            <p className="text-lg text-muted-foreground">
              Empowering citizens, officials, and organizations
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personas.map((persona, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 hover:shadow-lg transition-all animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 rounded-full ${persona.color} flex items-center justify-center mx-auto mb-4`}>
                  <persona.icon size={32} />
                </div>
                <h3 className="font-semibold text-foreground">{persona.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Snapshot */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Measurable Impact
            </h2>
            <p className="text-lg text-muted-foreground">
              Data-driven outcomes for rural transformation
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "65%", label: "Faster Grievance Resolution", color: "primary" },
              { value: "40%", label: "Improved Farmer Income Accuracy", color: "secondary" },
              { value: "80%", label: "Early Disease Detection Rate", color: "accent" },
              { value: "2x", label: "Skill-to-Job Matching Success", color: "primary" },
            ].map((metric, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6 text-center hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className={`text-4xl font-bold text-${metric.color} mb-2`}>
                  {metric.value}
                </div>
                <p className="text-muted-foreground text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/impact">
              <Button variant="outline">
                View Impact & SDG Alignment
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Transform Your Village?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join the smart village revolution with GramAI OS
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/demo">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Launch Demo
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
