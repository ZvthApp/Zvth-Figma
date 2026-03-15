import { Heart, MessageCircle, Share2, Bookmark, MoreVertical } from "lucide-react";
import { motion } from "motion/react";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface FeedPostProps {
  id: number;
  username: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  time: string;
  category: string;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

export function FeedPost({
  username,
  avatar,
  image,
  caption,
  likes,
  comments,
  time,
  category,
  onLike,
  onComment,
  onShare,
}: FeedPostProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    onLike?.();
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <motion.div
      className="border-b border-gray-100 pb-4 mb-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Post header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <Avatar className="w-10 h-10 flex-shrink-0">
            <ImageWithFallback
              src={avatar}
              alt={username}
              className="w-full h-full object-cover"
            />
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="text-gray-900 truncate">{username}</p>
            <p className="text-gray-500 text-xs">{time}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="px-3 py-1 bg-[#FF9F4A]/10 text-[#FF9F4A] rounded-full text-xs whitespace-nowrap">
            {category}
          </span>
          <button className="p-1 hover:bg-gray-50 rounded-lg transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Post image - double tap to like */}
      <div 
        className="w-full aspect-square bg-gray-100 relative select-none"
        onDoubleClick={handleLike}
      >
        <ImageWithFallback
          src={image}
          alt="Post"
          className="w-full h-full object-cover"
        />
        
        {/* Like animation on double tap */}
        {isLiked && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.6 }}
            key={Date.now()}
          >
            <Heart className="w-24 h-24 text-white fill-[#FF9F4A] drop-shadow-lg" />
          </motion.div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <motion.button
            className="flex items-center gap-2 active:scale-95 transition-transform"
            onClick={handleLike}
            whileTap={{ scale: 0.9 }}
          >
            <Heart
              className={`w-6 h-6 transition-colors ${
                isLiked ? "text-[#FF9F4A] fill-[#FF9F4A]" : "text-[#FF9F4A]"
              }`}
            />
            <span className="text-gray-900">{likeCount}</span>
          </motion.button>
          
          <motion.button
            className="flex items-center gap-2 active:scale-95 transition-transform"
            onClick={onComment}
            whileTap={{ scale: 0.9 }}
          >
            <MessageCircle className="w-6 h-6 text-[#FF9F4A]" />
            <span className="text-gray-900">{comments}</span>
          </motion.button>
          
          <motion.button
            className="active:scale-95 transition-transform"
            onClick={onShare}
            whileTap={{ scale: 0.9 }}
          >
            <Share2 className="w-6 h-6 text-[#FF9F4A]" />
          </motion.button>
        </div>
        
        <motion.button
          className="active:scale-95 transition-transform"
          onClick={handleSave}
          whileTap={{ scale: 0.9 }}
        >
          <Bookmark
            className={`w-6 h-6 transition-colors ${
              isSaved ? "text-[#FF9F4A] fill-[#FF9F4A]" : "text-[#FF9F4A]"
            }`}
          />
        </motion.button>
      </div>

      {/* Caption */}
      <div className="px-4">
        <p className="text-gray-900">
          <span className="font-medium">{username}</span>{" "}
          <span className="text-gray-700">{caption}</span>
        </p>
      </div>
    </motion.div>
  );
}
