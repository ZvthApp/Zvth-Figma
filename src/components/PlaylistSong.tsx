import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface PlaylistSongProps {
  id: number;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  language: string;
  isActive?: boolean;
  onClick?: () => void;
  onLike?: () => void;
}

export function PlaylistSong({
  title,
  artist,
  duration,
  cover,
  language,
  isActive = false,
  onClick,
  onLike,
}: PlaylistSongProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    onLike?.();
  };

  return (
    <motion.div
      className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors select-none ${
        isActive ? "bg-[#FF9F4A]/10" : "hover:bg-gray-50 active:bg-gray-100"
      }`}
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
        <ImageWithFallback
          src={cover}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p
          className={`truncate ${
            isActive ? "text-[#FF9F4A] font-medium" : "text-gray-900"
          }`}
        >
          {title}
        </p>
        <p className="text-gray-600 text-sm truncate">{artist}</p>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0">
        <span className="text-gray-600 text-xs px-2 py-1 bg-gray-100 rounded-full whitespace-nowrap">
          {language}
        </span>
        <span className="text-gray-600 text-sm whitespace-nowrap">
          {duration}
        </span>
        <motion.button
          className="active:scale-95 transition-transform"
          onClick={handleLike}
          whileTap={{ scale: 0.9 }}
        >
          <Heart
            className={`w-5 h-5 ${
              isLiked ? "text-[#FF9F4A] fill-[#FF9F4A]" : "text-gray-400"
            } hover:text-[#FF9F4A] transition-colors`}
          />
        </motion.button>
      </div>
    </motion.div>
  );
}
