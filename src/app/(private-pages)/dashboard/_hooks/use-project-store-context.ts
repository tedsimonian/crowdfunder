import { createContext, useContext } from "react";
import { useStore } from "zustand";

import {
  type ProjectState,
  type ProjectStore,
} from "~/state/project/project-store";

export const ProjectStoreContext = createContext<ProjectStore | null>(null);

export const useProjectStoreContext = <T>(
  selector: (state: ProjectState) => T,
): T => {
  const store = useContext(ProjectStoreContext);

  if (!store)
    throw new Error(
      "The component cannot be rendered outside of the ProjectStoreProvider",
    );

  return useStore(store, selector);
};

export default useProjectStoreContext;
