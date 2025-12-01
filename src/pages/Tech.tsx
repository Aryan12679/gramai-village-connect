import { Card } from "@/components/ui/card";
import { Database, Cloud, Brain, Cpu, Wifi, Lock } from "lucide-react";

const Tech = () => {
  const dataLayers = [
    {
      category: "Government Data",
      sources: [
        "Census data & demographics",
        "Land records & ownership",
        "Scheme enrollment data",
        "Infrastructure databases",
        "Budget & expenditure records"
      ]
    },
    {
      category: "Real-Time Data",
      sources: [
        "Weather APIs (IMD, OpenWeather)",
        "Market prices (AGMARKNET)",
        "Satellite imagery (Sentinel, ISRO)",
        "Mobile network data",
        "Citizen grievance inputs"
      ]
    },
    {
      category: "Health Data",
      sources: [
        "PHC & hospital records",
        "Disease surveillance systems",
        "ASHA worker reports",
        "Vaccination records",
        "Water quality data"
      ]
    },
    {
      category: "Economic Data",
      sources: [
        "Crop yield data",
        "Employment statistics",
        "MGNREGA job cards",
        "Bank transaction data",
        "MSP & procurement records"
      ]
    }
  ];

  const aiModels = [
    {
      icon: Brain,
      title: "Time-Series Forecasting",
      description: "Predict crop yields, disease outbreaks, and market prices",
      techniques: ["LSTM", "Prophet", "ARIMA"]
    },
    {
      icon: Cpu,
      title: "Graph Neural Networks",
      description: "Model village relationships and infrastructure dependencies",
      techniques: ["GCN", "GraphSAGE", "GAT"]
    },
    {
      icon: Cloud,
      title: "Reinforcement Learning",
      description: "Optimize resource allocation and policy decisions",
      techniques: ["Q-Learning", "Policy Gradient", "Actor-Critic"]
    },
    {
      icon: Brain,
      title: "Large Language Models",
      description: "Power CivicGPT for scheme recommendations and form assistance",
      techniques: ["GPT-based", "Fine-tuned", "RAG"]
    },
    {
      icon: Cpu,
      title: "Computer Vision",
      description: "Analyze satellite imagery for crop health and infrastructure",
      techniques: ["CNN", "ResNet", "YOLO"]
    },
    {
      icon: Cloud,
      title: "Anomaly Detection",
      description: "Identify corruption patterns and service delivery failures",
      techniques: ["Isolation Forest", "Autoencoders", "DBSCAN"]
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Data & AI Technology Stack
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Built on cutting-edge AI, powered by comprehensive data sources, and designed for scale
            </p>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Database className="mx-auto mb-4 text-primary" size={48} />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Comprehensive Data Foundation
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              GramAI OS aggregates data from multiple sources to create a complete picture of every village
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {dataLayers.map((layer, index) => (
              <Card
                key={index}
                className="p-6 border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <h3 className="text-xl font-bold text-foreground mb-4">{layer.category}</h3>
                <ul className="space-y-2">
                  {layer.sources.map((source, i) => (
                    <li key={i} className="flex items-start space-x-2 text-muted-foreground">
                      <span className="text-primary mt-1 flex-shrink-0">✓</span>
                      <span>{source}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Models */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Brain className="mx-auto mb-4 text-secondary" size={48} />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              AI & Machine Learning Models
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              State-of-the-art machine learning techniques power every module
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {aiModels.map((model, index) => (
              <Card
                key={index}
                className="p-6 border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <model.icon className="text-secondary" size={24} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{model.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                <div className="flex flex-wrap gap-2">
                  {model.techniques.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-muted rounded-full px-3 py-1 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              Platform Architecture
            </h2>
            <div className="space-y-6">
              {[
                {
                  layer: "Data Ingestion Layer",
                  icon: Wifi,
                  description: "Real-time data pipelines from 50+ sources with automated cleaning and validation"
                },
                {
                  layer: "Data Storage Layer",
                  icon: Database,
                  description: "Distributed databases optimized for time-series and graph data with petabyte-scale capacity"
                },
                {
                  layer: "AI Processing Layer",
                  icon: Brain,
                  description: "GPU clusters running multiple ML models in parallel with continuous retraining"
                },
                {
                  layer: "API & Service Layer",
                  icon: Cloud,
                  description: "RESTful APIs serving predictions, recommendations, and insights to applications"
                },
                {
                  layer: "Security Layer",
                  icon: Lock,
                  description: "End-to-end encryption, role-based access control, and audit logging for all operations"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                    <item.icon className="text-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{item.layer}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stats */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "50+", label: "Data Sources", sublabel: "Government & Private" },
              { value: "10+", label: "AI Models", sublabel: "In Production" },
              { value: "99.9%", label: "Uptime SLA", sublabel: "Platform Reliability" },
              { value: "< 2s", label: "Response Time", sublabel: "Average API Latency" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold text-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Principles */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">
              Our Technology Principles
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Open Standards",
                  description: "Built on open-source technologies and interoperable APIs for easy integration"
                },
                {
                  title: "Privacy First",
                  description: "Data anonymization, encryption, and strict access controls protect citizen privacy"
                },
                {
                  title: "Explainable AI",
                  description: "Every prediction comes with reasoning that officials and citizens can understand"
                },
                {
                  title: "Scalable by Design",
                  description: "Architecture supports growth from single village to nationwide deployment"
                },
                {
                  title: "Low Bandwidth",
                  description: "Optimized for rural internet connectivity with offline-first capabilities"
                },
                {
                  title: "Continuous Learning",
                  description: "Models improve automatically as more villages join and provide feedback"
                }
              ].map((principle, index) => (
                <Card key={index} className="p-6 border-border hover:border-primary/50 transition-all">
                  <h3 className="font-bold text-foreground mb-2">{principle.title}</h3>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tech;
