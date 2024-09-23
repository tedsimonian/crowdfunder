"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

type CountdownProps = {
  endDate?: Date | null;
  endText?: string | null;
};

const Countdown = ({ endDate, endText }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [hasEnded, setHasEnded] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = endDate ? endDate.getTime() - now.getTime() : 0;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        );
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60),
        );
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        if (days > 0) {
          setTimeLeft(`${days} day${days > 1 ? "s" : ""} left`);
        } else if (hours > 0) {
          setTimeLeft(`${hours} hour${hours > 1 ? "s" : ""} left`);
        } else if (minutes > 0) {
          setTimeLeft(`${minutes}:${seconds.toString().padStart(2, "0")}`);
        } else {
          setTimeLeft(`${seconds}`);
        }
      } else {
        setHasEnded(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [endDate]);

  if (!endDate) {
    return <span className="text-muted-foreground">N/A</span>;
  }

  if (hasEnded) {
    return <span className="text-destructive">{endText ?? "Ended"}</span>;
  }

  return (
    <div className="flex items-center space-x-1">
      <Clock className="mr-1 h-4 w-4 text-gray-500" aria-hidden="true" />
      <span aria-live="polite">{timeLeft}</span>
    </div>
  );
};

export default Countdown;
