import React from "react";
import { PlusIcon } from "@heroicons/react/24/outline";

interface SpinnerLoaderProps {
  size?: "sm" | "md" | "lg";
  speed?: "fast" | "medium" | "slow";
  className?: string;
  iconClassName?: string;
}

export default function SpinnerLoader({
  size = "lg",
  speed = "medium",
  className = "",
  iconClassName = "text-light-blue4",
}: SpinnerLoaderProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-24 w-24",
  };

  const speedClasses = {
    fast: "animate-spin-bezier-fast",
    medium: "animate-spin-bezier-medium",
    slow: "animate-spin-bezier-slow",
  };

  return (
    <div className={`inline-flex ${className}`}>
      <PlusIcon
        className={`${sizeClasses[size]} ${speedClasses[speed]} ${iconClassName}`}
      />
    </div>
  );
}
