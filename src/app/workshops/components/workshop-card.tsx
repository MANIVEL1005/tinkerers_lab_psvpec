import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ShowcaseWorkshop } from "@/lib/types";

interface WorkshopCardProps {
  workshop: ShowcaseWorkshop;
}

export function WorkshopCard({ workshop }: WorkshopCardProps) {
  return (
    <Card className="h-full flex flex-col bg-card/50">
      <CardHeader>
        <div className="flex justify-between items-center">
            <CardTitle className="text-xl">{workshop.title}</CardTitle>
            <Badge variant="outline">{workshop.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{workshop.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">
          Instructor: <span className="font-medium text-foreground">{workshop.instructor}</span>
        </p>
      </CardFooter>
    </Card>
  );
}
