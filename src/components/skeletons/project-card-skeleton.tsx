import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

const ProjectCardSkeleton = () => (
  <Card className="w-full overflow-hidden">
    <CardHeader className="p-0">
      <Skeleton className="h-48 w-full" />
    </CardHeader>
    <CardContent className="p-4">
      <Skeleton className="mb-2 h-6 w-3/4" />
      <Skeleton className="mb-4 h-4 w-full" />
      <Skeleton className="mb-2 h-2 w-full" />
      <Skeleton className="mb-4 h-4 w-1/4" />
      <Skeleton className="h-4 w-1/2" />
    </CardContent>
    <CardFooter className="flex items-center justify-between bg-muted/50 p-4">
      <div className="flex items-center space-x-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-4 w-24" />
      </div>
    </CardFooter>
  </Card>
);

export default ProjectCardSkeleton;
