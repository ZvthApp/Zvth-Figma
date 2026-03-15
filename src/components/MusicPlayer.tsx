import { motion } from "motion/react";
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat } from "lucide-react";
import { useState } from "react";
import { Slider } from "./ui/slider";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PlaylistSong } from "./PlaylistSong";
import { toast } from "sonner@2.0.3";

const mockPlaylist = [
  {
    id: 1,
    title: "Summer Vibes",
    artist: "Sarah Mitchell",
    duration: "3:45",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
    language: "English",
  },
  {
    id: 2,
    title: "Monsoon Dreams",
    artist: "Rahul Sharma",
    duration: "4:12",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    language: "Hindi",
  },
  {
    id: 3,
    title: "Electric Nights",
    artist: "DJ Nova",
    duration: "3:20",
    cover: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=300&h=300&fit=crop",
    language: "English",
  },
  {
    id: 4,
    title: "Soulful Melody",
    artist: "Maria Garcia",
    duration: "4:05",
    cover: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
    language: "Spanish",
  },
  {
    id: 5,
    title: "City Lights",
    artist: "Alex Chen",
    duration: "3:55",
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
    language: "English",
  },
  {
    id: 6,
    title: "Dil Se",
    artist: "Arijit Kumar",
    duration: "4:30",
    cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=300&fit=crop",
    language: "Hindi",
  },
  {
    id: 7,
    title: "Amor Eterno",
    artist: "Carlos Rodriguez",
    duration: "3:50",
    cover: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop",
    language: "Spanish",
  },
  {
    id: 8,
    title: "Midnight Jazz",
    artist: "Miles Davis Jr",
    duration: "5:15",
    cover: "https://images.unsplash.com/photo-1415886541506-6efc5e4b1786?w=300&h=300&fit=crop",
    language: "Instrumental",
  },
  {
    id: 9,
    title: "K-Pop Fusion",
    artist: "Seoul Stars",
    duration: "3:28",
    cover: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=300&h=300&fit=crop",
    language: "Korean",
  },
  {
    id: 10,
    title: "Reggae Sunset",
    artist: "Island Beats",
    duration: "4:00",
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=300&fit=crop",
    language: "English",
  },
  {
    id: 11,
    title: "Bhangra Nights",
    artist: "Punjab Kings",
    duration: "3:35",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    language: "Punjabi",
  },
  {
    id: 12,
    title: "Brazilian Beats",
    artist: "Rio Collective",
    duration: "3:42",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop",
    language: "Portuguese",
  },
];

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentSong, setCurrentSong] = useState(0);
  const [progress, setProgress] = useState([45]);
  const [isShuffled, setIsShuffled] = useState(false);
  const [isRepeating, setIsRepeating] = useState(false);

  const handleSongChange = (index: number) => {
    setCurrentSong(index);
    toast.success(`Now playing: ${mockPlaylist[index].title}`);
  };

  const handleLike = () => {
    toast.success("Added to favorites!");
  };

  const handlePrevious = () => {
    const newIndex = currentSong > 0 ? currentSong - 1 : mockPlaylist.length - 1;
    setCurrentSong(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentSong < mockPlaylist.length - 1 ? currentSong + 1 : 0;
    setCurrentSong(newIndex);
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Now Playing Card */}
      <div className="bg-gradient-to-b from-[#FF9F4A]/10 to-white p-6">
        <p className="text-center text-gray-600 text-sm mb-4">Now Playing</p>

        {/* Album Art */}
        <motion.div
          className="w-64 h-64 mx-auto rounded-3xl overflow-hidden shadow-2xl mb-6"
          animate={{ scale: isPlaying ? [1, 1.02, 1] : 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ImageWithFallback
            src={mockPlaylist[currentSong].cover}
            alt="Album Cover"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Song Info */}
        <div className="text-center mb-6">
          <h3 className="text-gray-900 mb-2">{mockPlaylist[currentSong].title}</h3>
          <p className="text-gray-600">{mockPlaylist[currentSong].artist}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-2">
          <Slider
            value={progress}
            onValueChange={setProgress}
            max={100}
            step={1}
            className="w-full cursor-pointer"
          />
        </div>
        <div className="flex justify-between text-gray-600 text-sm mb-6">
          <span>1:32</span>
          <span>{mockPlaylist[currentSong].duration}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mb-4">
          <motion.button
            className={`transition-colors ${isShuffled ? "text-[#FF9F4A]" : "text-gray-600"}`}
            onClick={() => setIsShuffled(!isShuffled)}
            whileTap={{ scale: 0.9 }}
          >
            <Shuffle className="w-5 h-5" />
          </motion.button>

          <motion.button
            className="active:scale-95 transition-transform"
            onClick={handlePrevious}
            whileTap={{ scale: 0.9 }}
          >
            <SkipBack className="w-6 h-6 text-gray-900 fill-gray-900" />
          </motion.button>

          <motion.button
            className="w-16 h-16 bg-[#FF9F4A] rounded-full flex items-center justify-center shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 text-white fill-white" />
            ) : (
              <Play className="w-7 h-7 text-white fill-white ml-1" />
            )}
          </motion.button>

          <motion.button
            className="active:scale-95 transition-transform"
            onClick={handleNext}
            whileTap={{ scale: 0.9 }}
          >
            <SkipForward className="w-6 h-6 text-gray-900 fill-gray-900" />
          </motion.button>

          <motion.button
            className={`transition-colors ${isRepeating ? "text-[#FF9F4A]" : "text-gray-600"}`}
            onClick={() => setIsRepeating(!isRepeating)}
            whileTap={{ scale: 0.9 }}
          >
            <Repeat className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Playlist */}
      <div className="flex-1 bg-white pb-20">
        <div className="px-4 py-3 border-b border-gray-100">
          <h4 className="text-gray-900">Up Next</h4>
        </div>

        <div className="p-4 space-y-2">
          {mockPlaylist.map((song, index) => (
            <PlaylistSong
              key={song.id}
              {...song}
              isActive={index === currentSong}
              onClick={() => handleSongChange(index)}
              onLike={handleLike}
            />
          ))}
        </div>
      </div>
    </div>
  );
}