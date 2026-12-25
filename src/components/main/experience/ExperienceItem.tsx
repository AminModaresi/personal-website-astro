import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ExperienceItemProps {
  title: string;
  company: string;
  link?: string;
  location?: string;
  duration?: string;
  description?: string;
  responsibilities: string[];
}

const ExperienceItem = ({
  title,
  company,
  link,
  location,
  duration,
  description,
  responsibilities,
}: ExperienceItemProps) => {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
          <div className="flex flex-col gap-2">
            <CardTitle className="text-xl md:text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text">
              {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
                  {company}
                </a>
              ) : (
                company
              )}
            </CardTitle>
            <CardDescription className="text-base md:text-lg font-medium text-muted-foreground">
              {title}
            </CardDescription>
          </div>
          <div className="flex flex-col sm:items-end gap-1">
            {duration && (
              <Badge variant="secondary" className="text-xs font-medium">
                {duration}
              </Badge>
            )}
            {location && (
              <Badge variant="outline" className="text-xs">
                {location}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="relative z-10">
        {description && (
          <p className="text-sm leading-relaxed text-foreground/90">{description}</p>
        )}
        {responsibilities.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              What I did
            </h4>
            <ul className="space-y-3">
              {responsibilities.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-sm leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0"></div>
                  <span className="text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
export default ExperienceItem;
