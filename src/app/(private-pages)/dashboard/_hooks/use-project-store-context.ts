import { createContext, useContext } from "react";
import { useStore } from "zustand";

import { type ProjectStateProps } from "~/state/project/project-store";

export const ProjectStoreContext = createContext<ProjectStateProps | null>(
  null,
);

export const useProjectStoreContext = <T>(
  selector: (state: ProjectStateProps) => T,
): T => {
  const context = useContext(ProjectStoreContext);

  if (!context)
    throw new Error(
      "The component cannot be rendered outside of the ProjectStoreProvider",
    );

  return useStore(context, selector);
};

export default useProjectStoreContext;
