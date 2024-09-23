"use client";

import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

import { Button } from "~/components/ui/button";

type ViewMode = "grid" | "list";

type GridListViewProps = {
  gridComponent: React.ReactNode;
  listComponent: React.ReactNode;
  title?: string;
};

const ButtonGroup = ({
  viewMode,
  setViewMode,
}: {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}) => {
  return (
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
  );
};

const GridListView = ({
  title,
  gridComponent,
  listComponent,
}: GridListViewProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        {title && <h1 className="text-2xl font-bold">{title}</h1>}
        <ButtonGroup viewMode={viewMode} setViewMode={setViewMode} />
      </div>
      {viewMode === "grid" ? gridComponent : listComponent}
    </div>
  );
};

export default GridListView;
