import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeatureItem } from "@/components/FeatureItem";
import {
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Users,
  MapPin,
  Clock,
  MessageSquare,
  Star,
  BarChart3,
  Filter,
  Bell,
  Shield,
  Languages,
  Link as LinkIcon
} from "lucide-react";

const Grievance = () => {
  const [activeTab, setActiveTab] = useState("citizen");

  const citizenFeatures = [
    {
      icon: Filter,
      title: "Grievance Category Selector",
      description: "Choose from predefined categories: roads, water, electricity, waste, health, education, ration/PDS, corruption, and other civic issues",
      function: "Properly classify complaints for faster routing to the right department"
    },
    {
      icon: FileText,
      title: "Multi-Step Registration Form",
      description: "Step-by-step form capturing: basic details, complaint category & description, location (village/ward/landmark), optional attachments",
      function: "Capture all necessary information in a structured, user-friendly manner"
    },
    {
      icon: AlertCircle,
      title: "Priority & Severity Tagging",
      description: "Citizen selects impact level: low, medium, high, or emergency",
      function: "Help the system prioritize resolution order based on urgency and impact"
    },
    {
      icon: Languages,
      title: "Language Support",
      description: "UI toggle to switch between English and regional languages (placeholder for future implementation)",
      function: "Make the system accessible to non-English speakers in every village"
    },
    {
      icon: CheckCircle,
      title: "Ticket Generation & ID",
      description: "Unique Complaint ID generated immediately upon submission",
      function: "Allow easy tracking and future reference of all complaints"
    },
    {
      icon: Clock,
      title: "Grievance Status Tracker",
      description: "Timeline view showing: Registered → Assigned → In Progress → Resolved → Reopened (if applicable)",
      function: "Provide complete transparency in the complaint resolution process"
    },
    {
      icon: TrendingUp,
      title: "Escalation Button",
      description: "If SLA time limits are crossed, citizen can escalate to higher authority",
      function: "Push unresolved issues from Panchayat → Block → District level automatically"
    },
    {
      icon: Star,
      title: "Feedback & Rating",
      description: "After resolution, citizens can rate satisfaction and add comments",
      function: "Measure quality of service and identify areas for improvement"
    },
    {
      icon: MessageSquare,
      title: "My Complaints Dashboard",
      description: "View all submitted complaints with status, dates, and categories in one place",
      function: "Track personal complaint history and follow up on pending issues"
    }
  ];

  const adminFeatures = [
    {
      icon: FileText,
      title: "Grievance Inbox",
      description: "List view of all incoming complaints with filters for category, priority, status, and date range",
      function: "Help officers efficiently manage their workload and prioritize tasks"
    },
    {
      icon: Users,
      title: "Assignment & Ownership",
      description: "UI to assign complaints to specific staff members or officers",
      function: "Clearly define accountability and responsibility for each complaint"
    },
    {
      icon: Clock,
      title: "SLA & Due Date Management",
      description: "Each complaint shows a due date based on priority level",
      function: "Track whether grievances are on-time or overdue, ensuring timely resolution"
    },
    {
      icon: Upload,
      title: "Status Update Panel",
      description: "Officers can update status with detailed notes and attach supporting documents",
      function: "Maintain a complete history of all actions taken on each complaint"
    },
    {
      icon: Bell,
      title: "Escalation Management",
      description: "Separate view for escalated cases with higher authority notifications",
      function: "Prioritize sensitive and time-critical issues requiring senior attention"
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Charts showing: complaints by category, average resolution time, resolved vs pending vs escalated, citizen satisfaction ratings",
      function: "Measure performance, identify bottlenecks, and track improvement trends"
    },
    {
      icon: MapPin,
      title: "Heatmap of Complaints",
      description: "Visual map showing geographic areas with high complaint density",
      function: "Guide resource allocation and identify systemic infrastructure problems"
    },
    {
      icon: Shield,
      title: "Corruption Detection",
      description: "AI flags suspicious patterns: repeated rejections, delayed payments, preferential treatment",
      function: "Identify potential corruption and improve governance transparency"
    },
    {
      icon: LinkIcon,
      title: "Integration with GramAI OS",
      description: "Grievance data feeds into AI Digital Twin and influences policy recommendations",
      function: "Ensure grievance insights inform broader village planning and budgeting"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-4">
              Powered by GramAI OS
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Smart Village Grievance System
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              End-to-end citizen grievance management with tracking, escalation, analytics, and full transparency. From registration to resolution, every step is monitored and measured.
            </p>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: "< 3 days", label: "Average Resolution Time", icon: Clock },
              { value: "95%", label: "On-Time Resolution Rate", icon: CheckCircle },
              { value: "4.2/5", label: "Citizen Satisfaction Score", icon: Star },
              { value: "100%", label: "Complaint Transparency", icon: Shield },
            ].map((stat, index) => (
              <Card key={index} className="p-6 text-center border-border hover:border-primary/50 transition-all">
                <stat.icon className="mx-auto mb-3 text-primary" size={32} />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features by User Type */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Complete Feature Set
            </h2>
            <p className="text-lg text-muted-foreground">
              Every feature and its function, clearly explained
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="citizen">Citizen Features</TabsTrigger>
              <TabsTrigger value="admin">Administration Features</TabsTrigger>
            </TabsList>

            <TabsContent value="citizen" className="space-y-4">
              {citizenFeatures.map((feature, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <FeatureItem {...feature} />
                </div>
              ))}
            </TabsContent>

            <TabsContent value="admin" className="space-y-4">
              {adminFeatures.map((feature, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <FeatureItem {...feature} />
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
              How It Works
            </h2>
            <div className="space-y-8">
              {[
                {
                  step: "1. Citizen Registers Complaint",
                  description: "Fill out the multi-step form with category, description, location, and priority. Upload photos if needed. Get unique Complaint ID instantly."
                },
                {
                  step: "2. Automatic Assignment",
                  description: "System routes complaint to relevant department based on category. Officer receives notification with full complaint details and SLA deadline."
                },
                {
                  step: "3. Officer Takes Action",
                  description: "Officer updates status with notes and photos. Citizen receives real-time notifications. Progress tracked on timeline view."
                },
                {
                  step: "4. Resolution & Feedback",
                  description: "Once resolved, citizen confirms satisfaction and rates the service. System closes ticket and generates performance analytics."
                },
                {
                  step: "5. Escalation (if needed)",
                  description: "If SLA is breached or citizen is unsatisfied, complaint automatically escalates to higher authority with full history."
                }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.step}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Integration */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-border p-8">
              <div className="flex items-start space-x-4 mb-4">
                <LinkIcon className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">
                    Integrated with GramAI OS
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    The Grievance System isn't standalone – it's a core module of GramAI OS that shares data with all other AI engines:
                  </p>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Repeated water shortage complaints automatically update the Digital Twin's infrastructure risk map</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Health-related grievances feed into the Disease Prediction Grid for early outbreak detection</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Grievance patterns influence CivicGPT's scheme recommendations and policy suggestions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span className="text-primary mt-1">•</span>
                      <span>Analytics help district officials prioritize budget allocation in next planning cycle</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Grievance Management?
          </h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join villages already using the Smart Grievance System to deliver faster, more transparent civic services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary">
              Try Demo System
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              Contact for Deployment
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Grievance;
