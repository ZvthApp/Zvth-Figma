import { MoreVertical } from "lucide-react";
import { EventStories } from "./EventStories";
import { FeedPost } from "./FeedPost";
import { toast } from "sonner@2.0.3";

const mockPosts = [
  {
    id: 1,
    username: "sarah_singer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=600&fit=crop",
    caption: "Just finished recording my new song! 🎵 What do you think?",
    likes: 1234,
    comments: 89,
    time: "2h ago",
    category: "Music",
  },
  {
    id: 2,
    username: "alex_dancer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=600&h=600&fit=crop",
    caption: "Dance is the hidden language of the soul 💃",
    likes: 2156,
    comments: 134,
    time: "4h ago",
    category: "Dance",
  },
  {
    id: 3,
    username: "mike_artist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=600&fit=crop",
    caption: "New digital art piece finished! Inspired by the city lights ✨",
    likes: 987,
    comments: 56,
    time: "6h ago",
    category: "Art",
  },
  {
    id: 4,
    username: "emma_photographer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=600&fit=crop",
    caption: "Golden hour magic 📸 Nature never disappoints",
    likes: 1567,
    comments: 92,
    time: "8h ago",
    category: "Photography",
  },
  {
    id: 5,
    username: "carlos_chef",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=600&fit=crop",
    caption: "New fusion recipe! Combining traditional flavors with modern techniques 👨‍🍳",
    likes: 2341,
    comments: 156,
    time: "10h ago",
    category: "Cooking",
  },
  {
    id: 6,
    username: "lisa_yoga",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=600&fit=crop",
    caption: "Morning meditation session by the beach 🧘‍♀️ Start your day with peace",
    likes: 1892,
    comments: 78,
    time: "12h ago",
    category: "Wellness",
  },
  {
    id: 7,
    username: "david_rapper",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=600&fit=crop",
    caption: "New track dropping this Friday! 🔥 Been working on this for months",
    likes: 3421,
    comments: 234,
    time: "14h ago",
    category: "Music",
  },
  {
    id: 8,
    username: "nina_makeup",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=600&fit=crop",
    caption: "Sunset inspired makeup look 🌅 Tutorial coming soon!",
    likes: 2789,
    comments: 187,
    time: "16h ago",
    category: "Beauty",
  },
];

export function HomeFeed() {
  const handleLike = () => {
    toast.success("Post liked!");
  };

  const handleComment = () => {
    toast.info("Comment feature coming soon!");
  };

  const handleShare = () => {
    toast.success("Share feature!");
  };

  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10 shadow-sm">
        <h3 className="text-gray-900">Feed</h3>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors active:bg-gray-100">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Event Stories */}
      <div className="sticky top-[57px] bg-white z-10 shadow-sm">
        <EventStories />
      </div>

      {/* Posts */}
      <div className="pb-20">
        {mockPosts.map((post) => (
          <FeedPost
            key={post.id}
            {...post}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
          />
        ))}
      </div>
    </div>
  );
}