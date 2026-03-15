import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { FilmCard } from "./FilmCard";
import { toast } from "sonner@2.0.3";

const mockFilms = [
  {
    id: 1,
    title: "City Lights",
    creator: "Emma Wilson",
    thumbnail: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=600&fit=crop",
    views: "12K",
    likes: 1234,
    duration: "2:45",
  },
  {
    id: 2,
    title: "Dance Revolution",
    creator: "Marcus Lee",
    thumbnail: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=400&h=600&fit=crop",
    views: "8.5K",
    likes: 892,
    duration: "1:30",
  },
  {
    id: 3,
    title: "Art in Motion",
    creator: "Sofia Chen",
    thumbnail: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=600&fit=crop",
    views: "15K",
    likes: 2103,
    duration: "3:12",
  },
  {
    id: 4,
    title: "Guitar Sessions",
    creator: "James Taylor",
    thumbnail: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=600&fit=crop",
    views: "9.2K",
    likes: 1456,
    duration: "2:00",
  },
  {
    id: 5,
    title: "Street Performance",
    creator: "Maya Davis",
    thumbnail: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=600&fit=crop",
    views: "11K",
    likes: 1678,
    duration: "1:45",
  },
  {
    id: 6,
    title: "Vocal Journey",
    creator: "Alex Rivera",
    thumbnail: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=600&fit=crop",
    views: "13K",
    likes: 1891,
    duration: "2:20",
  },
  {
    id: 7,
    title: "Urban Poetry",
    creator: "Chris Montana",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=600&fit=crop",
    views: "16K",
    likes: 2456,
    duration: "3:05",
  },
  {
    id: 8,
    title: "Cooking Master",
    creator: "Chef Antonio",
    thumbnail: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop",
    views: "19K",
    likes: 3102,
    duration: "4:15",
  },
  {
    id: 9,
    title: "Parkour Life",
    creator: "Jake Storm",
    thumbnail: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=600&fit=crop",
    views: "22K",
    likes: 3789,
    duration: "2:55",
  },
  {
    id: 10,
    title: "Piano Dreams",
    creator: "Lily Anderson",
    thumbnail: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=600&fit=crop",
    views: "14K",
    likes: 2234,
    duration: "3:30",
  },
  {
    id: 11,
    title: "Skateboard Tricks",
    creator: "Tony Hawks Jr",
    thumbnail: "https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=400&h=600&fit=crop",
    views: "18K",
    likes: 2987,
    duration: "2:10",
  },
  {
    id: 12,
    title: "Fashion Walk",
    creator: "Nina Styles",
    thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=600&fit=crop",
    views: "21K",
    likes: 3456,
    duration: "1:50",
  },
];

export function ShortFilms() {
  const handlePlay = (title: string) => {
    toast.info(`Playing: ${title}`, {
      description: "Video player coming soon",
    });
  };

  const handleLike = () => {
    toast.success("Film liked!");
  };

  const handleComment = () => {
    toast.info("Comments coming soon!");
  };

  const handleShare = () => {
    toast.success("Share feature!");
  };

  const handleUpload = () => {
    toast.info("Upload your film!", {
      description: "Share your talent with the world",
    });
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100 sticky top-0 bg-white z-10 shadow-sm">
        <h3 className="text-gray-900">Short Films</h3>
        <p className="text-gray-600 text-sm">Discover amazing talent videos</p>
      </div>

      {/* Grid of films */}
      <div className="p-4 pb-20 grid grid-cols-2 gap-4">
        {mockFilms.map((film) => (
          <FilmCard
            key={film.id}
            {...film}
            onPlay={() => handlePlay(film.title)}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
          />
        ))}
      </div>

      {/* Floating upload button */}
      <motion.button
        className="fixed bottom-24 right-6 w-14 h-14 bg-[#FF9F4A] rounded-full flex items-center justify-center shadow-lg z-20"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleUpload}
      >
        <Plus className="w-6 h-6 text-white" />
      </motion.button>
    </div>
  );
}