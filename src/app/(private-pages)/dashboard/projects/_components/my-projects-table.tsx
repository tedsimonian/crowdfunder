import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
import { Badge } from "~/components/ui/badge";
import { Progress } from "~/components/ui/progress";
import Countdown from "~/components/countdown";

import {
  formatCurrency,
  formatStatus,
  getStatusBadgeVariant,
} from "~/lib/utils";
import { type Project, type ProjectStatusType } from "~/types";

type MyProjectsTableViewProps = {
  projects: Project[];
};

const tableHeaders = [
  { label: "Project" },
  { label: "Status" },
  { label: "Goal" },
  { label: "Funded" },
  { label: "Time Left" },
  { label: "Total Funds" },
  { label: "Backers" },
];

const MyProjectsTableView = ({ projects }: MyProjectsTableViewProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {tableHeaders.map((header) => (
            <TableHead key={header.label}>{header.label}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((project) => (
          <TableRow key={project.id}>
            <TableCell>
              <div className="flex items-center space-x-3">
                <p className="font-medium">{project.title}</p>
                <div className="mt-1 flex gap-2">
                  <Badge variant="secondary">{project.category}</Badge>
                  <Badge>{project.subcategory}</Badge>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <Badge
                variant={getStatusBadgeVariant(
                  project.status as ProjectStatusType,
                )}
              >
                {formatStatus(project.status)}
              </Badge>
            </TableCell>
            <TableCell>
              {formatCurrency(
                project.goalAmount ? parseFloat(project.goalAmount) : 0,
              )}
            </TableCell>
            <TableCell>
              <Progress value={0} className="h-2 w-[60px]" />
              <span className="text-sm text-muted-foreground">{0}%</span>
            </TableCell>
            <TableCell>
              <Countdown endDate={project.campaignEndDate} />
            </TableCell>
            <TableCell>{formatCurrency(0)}</TableCell>
            <TableCell>{0}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default MyProjectsTableView;
