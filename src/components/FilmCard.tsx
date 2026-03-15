import { motion } from "motion/react";
import { Play, Heart, MessageCircle, Share2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface FilmCardProps {
  id: number;
  title: string;
  creator: string;
  thumbnail: string;
  views: string;
  likes: number;
  duration: string;
  onPlay?: () => void;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

export function FilmCard({
  title,
  creator,
  thumbnail,
  views,
  likes,
  duration,
  onPlay,
  onLike,
  onComment,
  onShare,
}: FilmCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    onLike?.();
  };

  return (
    <motion.div
      className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[9/16] bg-gray-100 group">
        <ImageWithFallback
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />

        {/* Play overlay */}
        <div
          className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors cursor-pointer"
          onClick={onPlay}
        >
          <motion.div
            className="w-14 h-14 rounded-full bg-[#FF9F4A] flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play className="w-6 h-6 text-white fill-white ml-1" />
          </motion.div>
        </div>

        {/* Duration */}
        <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg text-white text-xs">
          {duration}
        </div>

        {/* Views */}
        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg text-white text-xs">
          {views} views
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h4 className="text-gray-900 mb-1 truncate">{title}</h4>
        <p className="text-gray-600 text-xs mb-3 truncate">{creator}</p>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <motion.button
            className="flex items-center gap-1 active:scale-95 transition-transform"
            onClick={handleLike}
            whileTap={{ scale: 0.9 }}
          >
            <Heart
              className={`w-4 h-4 ${
                isLiked ? "text-[#FF9F4A] fill-[#FF9F4A]" : "text-[#FF9F4A]"
              }`}
            />
            <span className="text-xs text-gray-900">{likeCount}</span>
          </motion.button>
          
          <motion.button
            className="active:scale-95 transition-transform"
            onClick={onComment}
            whileTap={{ scale: 0.9 }}
          >
            <MessageCircle className="w-4 h-4 text-[#FF9F4A]" />
          </motion.button>
          
          <motion.button
            className="active:scale-95 transition-transform"
            onClick={onShare}
            whileTap={{ scale: 0.9 }}
          >
            <Share2 className="w-4 h-4 text-[#FF9F4A]" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
