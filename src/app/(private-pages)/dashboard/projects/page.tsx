"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import Image from "next/image";

import { Button } from "~/components/ui/button";
import { Card, CardContent, CardFooter } from "~/components/ui/card";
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
import { ScrollArea } from "~/components/ui/scroll-area";

import { ProjectStatus } from "~/server/db/schema";
import { cn, formatCurrency, formatStatus } from "~/lib/utils";

type ProjectStatusType = (typeof ProjectStatus)[keyof typeof ProjectStatus];

type Project = {
  id: string;
  title: string;
  image: string;
  tags: string[];
  status: ProjectStatusType;
  fundedPercentage: number;
  daysLeft: number | null;
  totalFunds: number;
  backers: number;
  goalAmount: number;
  fundsWithdrawn?: number;
  fundsLeft?: number;
};

const projects: Project[] = [
  {
    id: "1",
    title: "Eco-Friendly Water Bottle",
    image: "/placeholder.svg",
    tags: ["eco", "lifestyle"],
    status: ProjectStatus.LIVE,
    fundedPercentage: 75,
    daysLeft: 15,
    totalFunds: 50000,
    backers: 500,
    goalAmount: 66667,
  },
  {
    id: "2",
    title: "Smart Home Garden System",
    image: "/placeholder.svg",
    tags: ["tech", "garden"],
    status: ProjectStatus.FUNDED,
    fundedPercentage: 100,
    daysLeft: null,
    totalFunds: 75000,
    backers: 750,
    goalAmount: 75000,
    fundsWithdrawn: 70000,
    fundsLeft: 5000,
  },
  {
    id: "3",
    title: "Innovative Laptop Stand",
    image: "/placeholder.svg",
    tags: ["tech", "productivity"],
    status: ProjectStatus.APPROVED,
    fundedPercentage: 0,
    daysLeft: null,
    totalFunds: 0,
    backers: 0,
    goalAmount: 62500,
  },
  {
    id: "4",
    title: "Sustainable Fashion Line",
    image: "/placeholder.svg",
    tags: ["fashion", "eco"],
    status: ProjectStatus.REVISION_NEEDED,
    fundedPercentage: 0,
    daysLeft: null,
    totalFunds: 0,
    backers: 0,
    goalAmount: 50000,
  },
  {
    id: "5",
    title: "Revolutionary Fitness App",
    image: "/placeholder.svg",
    tags: ["health", "tech"],
    status: ProjectStatus.NOT_FUNDED,
    fundedPercentage: 60,
    daysLeft: null,
    totalFunds: 30000,
    backers: 250,
    goalAmount: 50000,
  },
];

const getStatusBadgeVariant = (status: ProjectStatusType) => {
  switch (status) {
    case ProjectStatus.LIVE:
    case ProjectStatus.FUNDED:
      return "default";
    case ProjectStatus.PENDING:
    case ProjectStatus.SUBMITTED:
    case ProjectStatus.APPROVED:
      return "secondary";
    case ProjectStatus.REVISION_NEEDED:
    case ProjectStatus.CANCELLED:
    case ProjectStatus.NOT_FUNDED:
      return "destructive";
    case ProjectStatus.DRAFT:
      return "outline";
    default:
      return "default";
  }
};

const ProjectCard = ({ project }: { project: Project }) => (
  <Card key={project.id} className="flex flex-col overflow-hidden">
    <CardContent className="flex-grow p-6">
      <div className="mb-4 flex flex-col items-start justify-between gap-2">
        <div className="flex gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
        <h2 className="text-xl font-semibold">{project.title}</h2>
      </div>
      <Badge
        variant={getStatusBadgeVariant(project.status)}
        className={cn("mb-4")}
      >
        {formatStatus(project.status)}
      </Badge>
      <p className="mb-2 text-sm">Goal: {formatCurrency(project.goalAmount)}</p>
      {project.status === ProjectStatus.LIVE && (
        <>
          <Progress value={project.fundedPercentage} className="mb-2 h-2" />
          <p className="mb-2 text-sm text-muted-foreground">
            {project.fundedPercentage}% funded
          </p>
          <p className="mb-4 text-sm font-medium">
            {project.daysLeft} days left
          </p>
        </>
      )}
      {project.status === ProjectStatus.FUNDED && (
        <>
          <p className="mb-2 text-sm">
            Total Raised: {formatCurrency(project.totalFunds)}
          </p>
          <p className="mb-2 text-sm">
            Funds Withdrawn: {formatCurrency(project.fundsWithdrawn ?? 0)}
          </p>
          <p className="mb-4 text-sm">
            Funds Left: {formatCurrency(project.fundsLeft ?? 0)}
          </p>
        </>
      )}
      {project.status === ProjectStatus.NOT_FUNDED && (
        <>
          <Progress value={project.fundedPercentage} className="mb-2 h-2" />
          <p className="mb-2 text-sm text-muted-foreground">
            {project.fundedPercentage}% funded
          </p>
          <p className="mb-4 text-sm">
            Raised: {formatCurrency(project.totalFunds)}
          </p>
        </>
      )}
    </CardContent>
    <CardFooter className="bg-muted p-6">
      <div className="flex w-full justify-between text-sm">
        <span>{formatCurrency(project.totalFunds)} raised</span>
        <span>{project.backers} backers</span>
      </div>
    </CardFooter>
  </Card>
);

const DashboardProjectsPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <ScrollArea className="h-[500px] pr-4">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Projects</h1>
        <div className="flex space-x-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="sr-only">Grid view</span>
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
            <span className="sr-only">List view</span>
          </Button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Goal</TableHead>
              <TableHead>Funded</TableHead>
              <TableHead>Time Left</TableHead>
              <TableHead>Total Funds</TableHead>
              <TableHead>Backers</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={48}
                      height={24}
                      className="rounded object-cover"
                    />
                    <div>
                      <p className="font-medium">{project.title}</p>
                      <div className="mt-1 flex gap-2">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(project.status)}>
                    {formatStatus(project.status)}
                  </Badge>
                </TableCell>
                <TableCell>{formatCurrency(project.goalAmount)}</TableCell>
                <TableCell>
                  <Progress
                    value={project.fundedPercentage}
                    className="h-2 w-[60px]"
                  />
                  <span className="text-sm text-muted-foreground">
                    {project.fundedPercentage}%
                  </span>
                </TableCell>
                <TableCell>
                  {project.daysLeft !== null
                    ? `${project.daysLeft} days`
                    : "N/A"}
                </TableCell>
                <TableCell>{formatCurrency(project.totalFunds)}</TableCell>
                <TableCell>{project.backers}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </ScrollArea>
  );
};

export default DashboardProjectsPage;
