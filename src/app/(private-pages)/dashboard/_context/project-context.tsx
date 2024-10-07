import { useRef } from "react";

import {
  createProjectStore,
  ProjectState,
  type ProjectStateProps,
} from "~/state/project/project-store";
import { ProjectStoreContext } from "../_hooks/use-project-store-context";

type ProjectStoreProviderProps = React.PropsWithChildren<ProjectState>;

export const ProjectStoreProvider = ({
  children,
  ...props
}: ProjectStoreProviderProps) => {
  const storeRef = useRef<ProjectState>();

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
