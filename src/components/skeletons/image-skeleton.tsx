import { Skeleton } from "~/components/ui/skeleton";

interface ImageSkeletonProps {
  showText?: boolean;
  width?: string;
  height?: string;
  className?: string;
}

const ImageSkeleton = ({
  showText = true,
  width = "w-full",
  height = "h-64",
  className = "",
}: ImageSkeletonProps) => {
  return (
    <div className={`relative ${width} ${height} ${className}`}>
      <Skeleton className="h-full w-full" />
      {showText && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm text-muted-foreground sm:text-base">
            Upload an image to view here
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageSkeleton;
