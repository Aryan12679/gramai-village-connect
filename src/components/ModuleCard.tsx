import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ModuleCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link: string;
  gradient?: string;
}

export const ModuleCard = ({ title, description, icon: Icon, link, gradient }: ModuleCardProps) => {
  return (
    <Card className="group relative overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative p-6">
        <div className={`w-12 h-12 rounded-lg ${gradient || 'bg-gradient-to-br from-primary to-secondary'} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
          <Icon className="text-primary-foreground" size={24} />
        </div>
        
        <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
          {description}
        </p>
        
        <Link to={link}>
          <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
            Learn More
          </Button>
        </Link>
      </div>
    </Card>
  );
};
