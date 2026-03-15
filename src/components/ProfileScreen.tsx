import { motion } from "motion/react";
import { Settings, Edit, Grid3x3, Film, Calendar } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const mockUserPosts = [
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1415886541506-6efc5e4b1786?w=300&h=300&fit=crop",
  "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop",
];

export function ProfileScreen() {
  return (
    <div className="bg-white min-h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10 shadow-sm">
        <h3 className="text-gray-900">Profile</h3>
        <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors active:bg-gray-100">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="pb-20">
        {/* Profile Header */}
        <motion.div
          className="p-6 bg-gradient-to-b from-[#FF9F4A]/5 to-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col items-center mb-4">
            <Avatar className="w-24 h-24 mb-4 ring-4 ring-[#FF9F4A]/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </Avatar>

            <h3 className="text-gray-900 mb-1">Sarah Mitchell</h3>
            <p className="text-gray-600 mb-4">@sarah_singer</p>

            <p className="text-gray-700 text-center mb-6 max-w-sm px-4">
              Singer • Songwriter • Music Producer 🎵
              <br />
              Sharing my musical journey with the world ✨
            </p>

            <Button className="bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-xl px-8 active:scale-[0.98] transition-transform">
              <Edit className="w-4 h-4 mr-2" />
              Edit Profile
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-6">
            <div className="text-center p-3 sm:p-4 rounded-xl bg-white">
              <p className="text-gray-900 mb-1">234</p>
              <p className="text-gray-600 text-sm">Posts</p>
            </div>
            <div className="text-center p-3 sm:p-4 rounded-xl bg-white">
              <p className="text-gray-900 mb-1">12.5K</p>
              <p className="text-gray-600 text-sm">Followers</p>
            </div>
            <div className="text-center p-3 sm:p-4 rounded-xl bg-white">
              <p className="text-gray-900 mb-1">890</p>
              <p className="text-gray-600 text-sm">Following</p>
            </div>
          </div>
        </motion.div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="px-4 mt-6">
          <TabsList className="w-full grid grid-cols-3 mb-4">
            <TabsTrigger value="posts" className="data-[state=active]:text-[#FF9F4A]">
              <Grid3x3 className="w-4 h-4 mr-2" />
              Posts
            </TabsTrigger>
            <TabsTrigger value="films" className="data-[state=active]:text-[#FF9F4A]">
              <Film className="w-4 h-4 mr-2" />
              Films
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:text-[#FF9F4A]">
              <Calendar className="w-4 h-4 mr-2" />
              Events
            </TabsTrigger>
          </TabsList>

          <TabsContent value="posts">
            <div className="grid grid-cols-3 gap-1">
              {mockUserPosts.map((post, index) => (
                <motion.div
                  key={index}
                  className="aspect-square bg-gray-100 rounded-lg overflow-hidden cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ImageWithFallback
                    src={post}
                    alt={`Post ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="films">
            <div className="grid grid-cols-2 gap-3">
              {mockUserPosts.slice(0, 6).map((film, index) => (
                <motion.div
                  key={index}
                  className="aspect-[9/16] bg-gray-100 rounded-2xl overflow-hidden cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ImageWithFallback
                    src={film}
                    alt={`Film ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events">
            <div className="space-y-3">
              {[
                { title: "Singing Competition", date: "Dec 25, 2025", status: "Won 1st Place", color: "border-[#FF9F4A]" },
                { title: "Music Festival", date: "Dec 20, 2025", status: "Participated", color: "border-[#FF9F4A]" },
                { title: "Talent Showcase", date: "Dec 15, 2025", status: "Performed", color: "border-[#FF9F4A]" },
                { title: "Open Mic Night", date: "Dec 10, 2025", status: "Featured Artist", color: "border-[#FF9F4A]" },
                { title: "YouTube Live Session", date: "Dec 5, 2025", status: "10K+ viewers", color: "border-[#FF9F4A]" },
                { title: "Collaboration Concert", date: "Nov 28, 2025", status: "Co-performer", color: "border-[#FF9F4A]" },
              ].map((event, index) => (
                <motion.div
                  key={index}
                  className={`p-4 rounded-xl bg-[#F4F4F4] border-l-4 ${event.color} cursor-pointer active:scale-[0.98] transition-transform`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h4 className="text-gray-900 mb-1">{event.title}</h4>
                  <p className="text-gray-600 text-sm mb-1">{event.date}</p>
                  <span className="text-[#FF9F4A] text-sm">{event.status}</span>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}