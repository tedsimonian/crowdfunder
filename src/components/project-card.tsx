"use client";

import Image from "next/image";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Badge } from "~/components/ui/badge";
import { Progress } from "~/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import Countdown from "~/components/countdown";

type ProjectCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  fundingGoal: number;
  currentFunding: number;
  category: string;
  subcategory: string;
  endDate?: Date | null;
  ownerName: string;
  ownerAvatarUrl: string;
};

const ProjectCard = ({
  title,
  description,
  imageUrl,
  fundingGoal,
  currentFunding,
  category,
  subcategory,
  endDate,
  ownerName,
  ownerAvatarUrl,
}: ProjectCardProps) => {
  const fundingPercentage = (currentFunding / fundingGoal) * 100;
  const fund = isNaN(fundingPercentage) ? 0 : fundingPercentage;

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="mb-2 flex items-start justify-between">
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <div className="flex space-x-2">
            <Badge variant="secondary">{category}</Badge>
            <Badge variant="outline">{subcategory}</Badge>
          </div>
        </div>
        <p className="mb-4 text-sm text-muted-foreground">{description}</p>
        <div className="space-y-2">
          <Progress value={fund} className="w-full" />
          <div className="flex justify-between text-sm">
            <span>{fund.toFixed(0)}% funded</span>
          </div>
        </div>
        {endDate && (
          <div className="mt-4 text-sm font-medium">
            <Countdown endDate={endDate} endText="Campaign has ended" />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-muted/50 p-4">
        <div className="flex items-center space-x-2">
          <Avatar>
            <AvatarImage src={ownerAvatarUrl} alt={ownerName} />
            <AvatarFallback>
              {ownerName
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium">{ownerName}</span>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
