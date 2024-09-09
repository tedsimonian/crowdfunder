import ThreeColumns from "../ui/three-columns";
import ProjectCardSkeleton from "./project-card-skeleton";

const AllProjectsSkeleton = () => {
  return (
    <ThreeColumns>
      {Array(6).map((_, index) => (
        <ProjectCardSkeleton key={index} />
      ))}
    </ThreeColumns>
  );
};

export default AllProjectsSkeleton;
