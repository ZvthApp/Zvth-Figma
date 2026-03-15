import { motion } from "motion/react";
import { Clock } from "lucide-react";

interface EventStoryCircleProps {
  id: number;
  title: string;
  startTime: string;
  category: string;
  status: "live" | "upcoming" | "completed";
  minutesLeft?: number;
  minutesAgo?: number;
  index?: number;
  onClick?: () => void;
}

export function EventStoryCircle({
  title,
  status,
  minutesLeft,
  minutesAgo,
  startTime,
  index = 0,
  onClick,
}: EventStoryCircleProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "border-green-500";
      case "upcoming":
        return "border-red-500";
      case "completed":
        return "border-gray-400";
      default:
        return "border-gray-400";
    }
  };

  const getTimeText = () => {
    if (status === "live" && minutesLeft) {
      return `${minutesLeft}m left`;
    }
    if (status === "upcoming" && minutesLeft) {
      const hours = Math.floor(minutesLeft / 60);
      const mins = minutesLeft % 60;
      if (hours > 0) {
        return `in ${hours}h ${mins}m`;
      }
      return `in ${mins}m`;
    }
    if (status === "completed" && minutesAgo) {
      return `${minutesAgo}m ago`;
    }
    return startTime;
  };

  return (
    <motion.div
      className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0 select-none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {/* Story circle with colored border */}
      <div className="relative">
        <div
          className={`w-16 h-16 rounded-full border-[3px] ${getStatusColor(
            status
          )} p-[3px] bg-white`}
        >
          <div
            className={`w-full h-full rounded-full flex items-center justify-center ${
              status === "live"
                ? "bg-green-500"
                : status === "upcoming"
                ? "bg-red-500"
                : "bg-gray-400"
            }`}
          >
            <Clock className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Live indicator pulse */}
        {status === "live" && (
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </div>

      {/* Event info */}
      <div className="flex flex-col items-center max-w-[70px]">
        <p className="text-xs text-gray-900 truncate w-full text-center">
          {title}
        </p>
        <p
          className={`text-[10px] ${
            status === "live"
              ? "text-green-600"
              : status === "upcoming"
              ? "text-red-600"
              : "text-gray-500"
          }`}
        >
          {getTimeText()}
        </p>
      </div>
    </motion.div>
  );
}
