import { ScrollArea } from "~/components/ui/scroll-area";
import MyProjects from "./_components/my-projects";

const DashboardProjectsPage = () => {
  return (
    <ScrollArea className="h-[500px] pr-4">
      <MyProjects />
    </ScrollArea>
  );
};

export default DashboardProjectsPage;
