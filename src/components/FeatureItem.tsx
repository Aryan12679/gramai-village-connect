import { LucideIcon } from "lucide-react";

interface FeatureItemProps {
  icon: LucideIcon;
  title: string;
  description: string;
  function: string;
}

export const FeatureItem = ({ icon: Icon, title, description, function: functionDesc }: FeatureItemProps) => {
  return (
    <div className="border border-border rounded-lg p-5 hover:border-primary/50 hover:shadow-md transition-all bg-card">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon className="text-primary" size={20} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-semibold text-foreground mb-1">{title}</h4>
          <p className="text-sm text-muted-foreground mb-2">{description}</p>
          <div className="bg-muted/50 rounded px-3 py-2 mt-2">
            <p className="text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Function:</span> {functionDesc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
