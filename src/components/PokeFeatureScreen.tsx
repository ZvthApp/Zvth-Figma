import { motion } from "motion/react";
import { X, Zap, Clock, TrendingUp, Sparkles, Heart, Star, Flame, Settings } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { toast } from "sonner@2.0.3";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PokeFeatureScreenProps {
  onCancel: () => void;
}

interface PokeHistory {
  id: number;
  username: string;
  avatar: string;
  action: "sent" | "received";
  time: string;
}

interface PokeStyle {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  gradient: string;
  cost: number;
  premium: boolean;
}

const pokeStyles: PokeStyle[] = [
  {
    id: "zvth",
    name: "Zvth",
    icon: Zap,
    color: "text-[#FF9F4A]",
    gradient: "from-[#FF9F4A] to-[#FFB347]",
    cost: 0,
    premium: false,
  },
  {
    id: "sparkle",
    name: "Sparkle",
    icon: Sparkles,
    color: "text-[#8B5CF6]",
    gradient: "from-[#8B5CF6] to-[#CDB4DB]",
    cost: 5,
    premium: false,
  },
  {
    id: "heart",
    name: "Heart",
    icon: Heart,
    color: "text-[#FF6B6B]",
    gradient: "from-[#FF6B6B] to-[#EF4444]",
    cost: 10,
    premium: false,
  },
  {
    id: "star",
    name: "Star",
    icon: Star,
    color: "text-[#F59E0B]",
    gradient: "from-[#F59E0B] to-[#FFD6A5]",
    cost: 15,
    premium: true,
  },
  {
    id: "fire",
    name: "Fire",
    icon: Flame,
    color: "text-[#EF4444]",
    gradient: "from-[#EF4444] to-[#FF9F4A]",
    cost: 20,
    premium: true,
  },
];

const mockPokeHistory: PokeHistory[] = [
  {
    id: 1,
    username: "alex_dancer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    action: "received",
    time: "2 min ago",
  },
  {
    id: 2,
    username: "emma_photographer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    action: "sent",
    time: "15 min ago",
  },
  {
    id: 3,
    username: "mike_artist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    action: "received",
    time: "1 hour ago",
  },
  {
    id: 4,
    username: "lisa_yoga",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    action: "sent",
    time: "3 hours ago",
  },
];

export function PokeFeatureScreen({ onCancel }: PokeFeatureScreenProps) {
  const [activeTab, setActiveTab] = useState<"send" | "history">("send");
  const [isPulsing, setIsPulsing] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<PokeStyle>(pokeStyles[0]);

  const handleZvthPoke = () => {
    setIsPulsing(true);
    
    setTimeout(() => {
      toast.success("⚡ Zvth sent!", {
        description: "Quick attention signal delivered",
      });
      setIsPulsing(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <h3 className="text-gray-900">Zvth</h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab("send")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "send"
              ? "text-[#FF9F4A]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Send Zvth
          {activeTab === "send" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="tabIndicator"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "history"
              ? "text-[#FF9F4A]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Clock className="w-4 h-4 inline mr-2" />
          History
          {activeTab === "history" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="tabIndicator"
            />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {activeTab === "send" ? (
          <>
            {/* What is Zvth */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex justify-center mb-6">
                <motion.div
                  className="relative"
                  animate={
                    isPulsing
                      ? {
                          scale: [1, 1.2, 1],
                        }
                      : {}
                  }
                  transition={{ duration: 0.5 }}
                >
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#FF9F4A] to-[#FFB347] flex items-center justify-center shadow-xl">
                    <Zap className="w-16 h-16 text-white fill-white" />
                  </div>
                  
                  {/* Pulse rings */}
                  {isPulsing && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-[#FF9F4A]"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1, repeat: 2 }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full border-4 border-[#FFB347]"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 1, delay: 0.2, repeat: 2 }}
                      />
                    </>
                  )}
                </motion.div>
              </div>

              <h2 className="text-center text-gray-900 mb-3">
                Send a quick attention signal
              </h2>
              <p className="text-center text-gray-600 mb-6">
                Zvth is a fun, friendly way to get someone's attention instantly. It's like a digital wave! 👋
              </p>

              {/* Info Cards */}
              <div className="space-y-3 mb-6">
                <div className="p-4 rounded-xl bg-[#FF9F4A]/5 border border-[#FF9F4A]/20">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FF9F4A]/20 flex items-center justify-center flex-shrink-0">
                      <Zap className="w-4 h-4 text-[#FF9F4A]" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">Instant notification</h4>
                      <p className="text-gray-600 text-sm">
                        They'll get an immediate alert
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FF9F4A]/5 border border-[#FF9F4A]/20">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#FF9F4A]/20 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 text-[#FF9F4A]" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">Boost engagement</h4>
                      <p className="text-gray-600 text-sm">
                        Great for starting conversations
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Zvth Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={handleZvthPoke}
                  disabled={isPulsing}
                  className="w-full h-14 bg-gradient-to-r from-[#FF9F4A] to-[#FFB347] hover:from-[#FF9F4A]/90 hover:to-[#FFB347]/90 text-white rounded-xl transition-all shadow-lg"
                >
                  <Zap className="w-6 h-6 mr-2 fill-white" />
                  Send Zvth
                </Button>
              </motion.div>

              <p className="text-center text-gray-500 text-sm mt-3">
                Tap to send a quick attention signal
              </p>
            </motion.div>
          </>
        ) : (
          <>
            {/* History Tab */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="text-gray-900 mb-4">Recent Zvth Activity</h4>
              
              {mockPokeHistory.length > 0 ? (
                <div className="space-y-3">
                  {mockPokeHistory.map((poke, index) => (
                    <motion.div
                      key={poke.id}
                      className="flex items-center gap-3 p-4 rounded-xl bg-[#F4F4F4] hover:bg-gray-200 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Avatar className="w-12 h-12 flex-shrink-0">
                        <ImageWithFallback
                          src={poke.avatar}
                          alt={poke.username}
                          className="w-full h-full object-cover"
                        />
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <p className="text-gray-900 truncate">
                          {poke.username}
                        </p>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              poke.action === "sent"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {poke.action === "sent" ? "Sent" : "Received"}
                          </span>
                          <span className="text-gray-500 text-xs">
                            {poke.time}
                          </span>
                        </div>
                      </div>

                      <Zap className="w-5 h-5 text-[#FF9F4A] flex-shrink-0" />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No Zvth history yet</p>
                  <p className="text-gray-400 text-sm">
                    Start sending signals to see your activity
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}