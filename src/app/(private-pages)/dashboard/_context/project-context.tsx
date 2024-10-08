"use client";

import { useRef } from "react";

import {
  createProjectStore,
  type ProjectStore,
  type ProjectStateProps,
} from "~/state/project/project-store";
import { ProjectStoreContext } from "../_hooks/use-project-store-context";

type ProjectStoreProviderProps = React.PropsWithChildren<ProjectStateProps>;

export const ProjectStoreProvider = ({
  children,
  ...props
}: ProjectStoreProviderProps) => {
  const storeRef = useRef<ProjectStore>();

  if (!storeRef.current) {
    storeRef.current = createProjectStore(props);
  }

  return (
    <ProjectStoreContext.Provider value={storeRef.current}>
      {children}
    </ProjectStoreContext.Provider>
  );
};

export default ProjectStoreProvider;
