import { motion } from "motion/react";
import { Check, Crown, TrendingUp, Sparkles, Star } from "lucide-react";

export type CreatorLabelType = "verified" | "trending" | "new" | "premium" | "rising";

interface CreatorLabelProps {
  type: CreatorLabelType;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const labelConfig: Record<
  CreatorLabelType,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bgColor: string;
    borderColor: string;
  }
> = {
  verified: {
    label: "Verified",
    icon: Check,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  trending: {
    label: "Trending",
    icon: TrendingUp,
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  new: {
    label: "New Creator",
    icon: Sparkles,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  premium: {
    label: "Premium",
    icon: Crown,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
  },
  rising: {
    label: "Rising Star",
    icon: Star,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
};

export function CreatorLabel({ type, size = "md", className = "" }: CreatorLabelProps) {
  const config = labelConfig[type];
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-3 py-1 text-sm gap-1.5",
    lg: "px-4 py-1.5 text-base gap-2",
  };

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  };

  return (
    <motion.div
      className={`inline-flex items-center rounded-full border ${config.bgColor} ${config.borderColor} ${sizeClasses[size]} ${className}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
    >
      <Icon className={`${config.color} ${iconSizes[size]}`} />
      <span className={`${config.color} font-medium`}>{config.label}</span>
    </motion.div>
  );
}
