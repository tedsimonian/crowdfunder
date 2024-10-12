"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Card, CardContent, CardFooter } from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Progress } from "~/components/ui/progress";
import Countdown from "~/components/countdown";
import ContextHoverOverlay from "~/components/context-hover-overlay";

import { ProjectStatus } from "~/server/db/schema";
import {
  cn,
  formatCurrency,
  formatStatus,
  getStatusBadgeVariant,
} from "~/lib/utils";
import {
  type ProjectStatusType,
  type Project,
  type ActionState,
} from "~/types";
import { onDeleteProjectAction } from "../projects/_actions/on-delete-project-action";
import { getInternalRoute } from "~/lib/routes";

type MyProjectCardProps = {
  project: Project;
};

const BaseCard = ({ project }: MyProjectCardProps) => {
  return (
    <Card className="flex flex-col overflow-hidden">
      <CardContent className="flex-grow p-6">
        <div className="mb-4 flex flex-col items-start justify-between gap-2">
          <div className="flex gap-2">
            <Badge variant="secondary">{project.category}</Badge>
            <Badge>{project.subcategory}</Badge>
          </div>
          <h2 className="text-xl font-semibold">{project.title}</h2>
        </div>
        <Badge
          variant={getStatusBadgeVariant(project.status as ProjectStatusType)}
          className={cn("mb-4")}
        >
          {formatStatus(project.status)}
        </Badge>
        <p className="mb-2 text-sm">
          Goal:{" "}
          {formatCurrency(
            project.goalAmount ? parseFloat(project.goalAmount) : 0,
          )}
        </p>
        {project.status === ProjectStatus.LIVE && (
          <>
            <Progress value={0} className="mb-2 h-2" />
            <p className="mb-2 text-sm text-muted-foreground">0% funded</p>
            <Countdown endDate={project.campaignEndDate} />
          </>
        )}
      </CardContent>
      <CardFooter className="bg-muted p-6">
        <div className="flex w-full justify-between text-sm">
          <span>{formatCurrency(0)} raised</span>
          <span>{0} backers</span>
        </div>
      </CardFooter>
    </Card>
  );
};

const MyProjectCard = ({ project }: MyProjectCardProps) => {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(true);
  const [actionState, setActionState] = useState<ActionState>({
    message: "",
    success: false,
    error: false,
    toastId: "",
  });

  useEffect(() => {
    if (actionState.toastId) {
      toast.dismiss(actionState.toastId);
    }

    if (actionState.success) {
      toast.success(actionState.message, {
        richColors: true,
      });
      setIsVisible(false);
      router.refresh();
    } else if (actionState.error) {
      toast.error(actionState.message, {
        richColors: true,
      });
    }
  }, [actionState, router]);

  const handleViewProject = (projectId: string, slug: string) => {
    router.push(getInternalRoute("view_project", { id: projectId, slug }));
  };

  const handleEditProject = (projectId: string, slug: string) => {
    router.push(getInternalRoute("edit_project", { id: projectId, slug }));
  };

  const handleDeleteProject = async (projectId: string, slug: string) => {
    const toastId = toast.loading("Deleting project...", {
      richColors: true,
    });
    const state = await onDeleteProjectAction(projectId, slug);
    setActionState({ ...state, toastId });
  };

  return (
    <ContextHoverOverlay
      isVisible={isVisible}
      view={{
        onClick: () => handleViewProject(project.id, project.slug),
      }}
      edit={{
        onClick: () => handleEditProject(project.id, project.slug),
      }}
      destructive={{
        alertButtonLabel: "Delete",
        alertDescription:
          "This action cannot be undone. This will permanently delete the project.",
        alertTitle: `Are you sure you want to delete ${project.title}?`,
        onConfirm: async () =>
          await handleDeleteProject(project.id, project.slug),
      }}
    >
      <BaseCard project={project} />
    </ContextHoverOverlay>
  );
};

export default React.memo(MyProjectCard);
