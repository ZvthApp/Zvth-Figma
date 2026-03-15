import { motion, AnimatePresence } from "motion/react";
import { X, Zap, Clock, TrendingUp, Sparkles, Heart, Star, Flame, Crown, Settings2 } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { toast } from "sonner@2.0.3";
import { Avatar } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PokeFeatureEnhancedProps {
  onCancel: () => void;
  userCoins?: number;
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

interface PokeHistory {
  id: number;
  username: string;
  avatar: string;
  action: "sent" | "received";
  time: string;
  style: string;
}

const pokeStyles: PokeStyle[] = [
  {
    id: "zvth",
    name: "Zvth",
    icon: Zap,
    color: "#FF9F4A",
    gradient: "from-[#FF9F4A] to-[#FFB347]",
    cost: 0,
    premium: false,
  },
  {
    id: "sparkle",
    name: "Sparkle",
    icon: Sparkles,
    color: "#8B5CF6",
    gradient: "from-[#8B5CF6] to-[#CDB4DB]",
    cost: 5,
    premium: false,
  },
  {
    id: "heart",
    name: "Heart",
    icon: Heart,
    color: "#FF6B6B",
    gradient: "from-[#FF6B6B] to-[#EF4444]",
    cost: 10,
    premium: false,
  },
  {
    id: "star",
    name: "Star",
    icon: Star,
    color: "#F59E0B",
    gradient: "from-[#F59E0B] to-[#FFD6A5]",
    cost: 15,
    premium: true,
  },
  {
    id: "fire",
    name: "Fire",
    icon: Flame,
    color: "#EF4444",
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
    style: "zvth",
  },
  {
    id: 2,
    username: "emma_photographer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    action: "sent",
    time: "15 min ago",
    style: "heart",
  },
  {
    id: 3,
    username: "mike_artist",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    action: "received",
    time: "1 hour ago",
    style: "sparkle",
  },
];

export function PokeFeatureEnhanced({ onCancel, userCoins = 250 }: PokeFeatureEnhancedProps) {
  const [activeTab, setActiveTab] = useState<"send" | "styles" | "history">("send");
  const [selectedStyle, setSelectedStyle] = useState<PokeStyle>(pokeStyles[0]);
  const [isPulsing, setIsPulsing] = useState(false);
  const [cooldownTime, setCooldownTime] = useState(0);
  const [showCustomize, setShowCustomize] = useState(false);

  // Cooldown timer
  useEffect(() => {
    if (cooldownTime > 0) {
      const timer = setTimeout(() => setCooldownTime(cooldownTime - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldownTime]);

  const handleSendPoke = () => {
    // Check cooldown
    if (cooldownTime > 0) {
      toast.error(`Please wait ${cooldownTime}s before sending again`);
      return;
    }

    // Check if user has enough coins for premium styles
    if (selectedStyle.cost > 0 && userCoins < selectedStyle.cost) {
      toast.error("Insufficient coins!", {
        description: `You need ${selectedStyle.cost} coins for this style`,
      });
      return;
    }

    setIsPulsing(true);
    
    setTimeout(() => {
      const emoji = selectedStyle.id === "zvth" ? "⚡" : 
                    selectedStyle.id === "sparkle" ? "✨" :
                    selectedStyle.id === "heart" ? "❤️" :
                    selectedStyle.id === "star" ? "⭐" : "🔥";

      toast.success(`${emoji} ${selectedStyle.name} sent!`, {
        description: selectedStyle.cost > 0 ? `Cost: ${selectedStyle.cost} coins` : "Quick attention signal delivered",
      });
      setIsPulsing(false);
      setCooldownTime(10); // 10 second cooldown
    }, 1000);
  };

  const Icon = selectedStyle.icon;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <div>
          <h3 className="text-gray-900">Zvth</h3>
          <p className="text-xs text-gray-500">{userCoins} coins available</p>
        </div>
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
            activeTab === "send" ? "text-[#FF9F4A]" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Zap className="w-4 h-4 inline mr-2" />
          Send
          {activeTab === "send" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="pokeTab"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab("styles")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "styles" ? "text-[#FF9F4A]" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Settings2 className="w-4 h-4 inline mr-2" />
          Styles
          {activeTab === "styles" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="pokeTab"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "history" ? "text-[#FF9F4A]" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Clock className="w-4 h-4 inline mr-2" />
          History
          {activeTab === "history" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="pokeTab"
            />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <AnimatePresence mode="wait">
          {activeTab === "send" && (
            <motion.div
              key="send"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Preview Icon */}
              <div className="flex justify-center mb-6">
                <motion.div
                  className="relative"
                  animate={isPulsing ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <div
                    className={`w-32 h-32 rounded-full bg-gradient-to-br ${selectedStyle.gradient} flex items-center justify-center shadow-xl`}
                  >
                    <Icon className="w-16 h-16 text-white" style={{ fill: selectedStyle.id === "zvth" ? "white" : "none" }} />
                  </div>
                  
                  {/* Pulse rings */}
                  {isPulsing && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full border-4"
                        style={{ borderColor: selectedStyle.color }}
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1, repeat: 2 }}
                      />
                      <motion.div
                        className="absolute inset-0 rounded-full border-4"
                        style={{ borderColor: selectedStyle.color }}
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ duration: 1, delay: 0.2, repeat: 2 }}
                      />
                    </>
                  )}
                </motion.div>
              </div>

              <div className="text-center mb-6">
                <h2 className="text-gray-900 mb-2">{selectedStyle.name}</h2>
                <p className="text-gray-600 text-sm">
                  {selectedStyle.cost === 0
                    ? "Free signal"
                    : `${selectedStyle.cost} coins • ${selectedStyle.premium ? "Premium" : "Standard"}`}
                </p>
              </div>

              {/* Info */}
              <div className="space-y-3 mb-6">
                <div className="p-4 rounded-xl bg-[#F4F4F4]">
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${selectedStyle.gradient} flex items-center justify-center flex-shrink-0`}>
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900 mb-1">Instant notification</h4>
                      <p className="text-gray-600 text-sm">They'll get an immediate alert with your chosen style</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Send Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={handleSendPoke}
                  disabled={isPulsing || cooldownTime > 0 || (selectedStyle.cost > 0 && userCoins < selectedStyle.cost)}
                  className={`w-full h-14 rounded-xl transition-all shadow-lg ${
                    cooldownTime > 0 || (selectedStyle.cost > 0 && userCoins < selectedStyle.cost)
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : `bg-gradient-to-r ${selectedStyle.gradient} hover:opacity-90 text-white`
                  }`}
                >
                  <Icon className="w-6 h-6 mr-2" />
                  {cooldownTime > 0
                    ? `Wait ${cooldownTime}s`
                    : isPulsing
                    ? "Sending..."
                    : `Send ${selectedStyle.name}`}
                </Button>
              </motion.div>

              {/* Cooldown Progress */}
              {cooldownTime > 0 && (
                <motion.div
                  className="mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r ${selectedStyle.gradient}`}
                      initial={{ width: "100%" }}
                      animate={{ width: "0%" }}
                      transition={{ duration: cooldownTime, ease: "linear" }}
                    />
                  </div>
                  <p className="text-center text-gray-500 text-sm mt-2">
                    ⏱️ Cooldown prevents spam
                  </p>
                </motion.div>
              )}

              {/* Change Style Button */}
              <Button
                onClick={() => setActiveTab("styles")}
                className="w-full h-12 mt-4 bg-white border-2 border-gray-200 hover:border-[#FF9F4A] text-gray-700 rounded-xl transition-all"
              >
                <Settings2 className="w-4 h-4 mr-2" />
                Change Style
              </Button>
            </motion.div>
          )}

          {activeTab === "styles" && (
            <motion.div
              key="styles"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-gray-900 mb-4">Choose Your Style</h4>
              <div className="space-y-3">
                {pokeStyles.map((style, index) => {
                  const StyleIcon = style.icon;
                  const isSelected = selectedStyle.id === style.id;
                  const canAfford = userCoins >= style.cost;

                  return (
                    <motion.button
                      key={style.id}
                      onClick={() => {
                        setSelectedStyle(style);
                        toast.success(`${style.name} style selected!`);
                      }}
                      className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                        isSelected
                          ? "border-[#FF9F4A] bg-[#FF9F4A]/5 shadow-lg"
                          : canAfford
                          ? "border-gray-200 bg-white hover:border-gray-300"
                          : "border-gray-100 bg-gray-50 opacity-60"
                      }`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileTap={canAfford ? { scale: 0.98 } : {}}
                      disabled={!canAfford}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${style.gradient} flex items-center justify-center flex-shrink-0`}>
                          <StyleIcon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-gray-900">{style.name}</h4>
                            {style.premium && (
                              <span className="px-2 py-0.5 bg-[#F59E0B]/10 text-[#F59E0B] text-xs rounded-full">
                                <Crown className="w-3 h-3 inline mr-1" />
                                Premium
                              </span>
                            )}
                            {isSelected && (
                              <motion.div
                                className="ml-auto w-6 h-6 rounded-full bg-[#FF9F4A] flex items-center justify-center"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                              >
                                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              </motion.div>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm">
                            {style.cost === 0 ? "Free" : `${style.cost} coins`}
                            {!canAfford && style.cost > 0 && " • Insufficient coins"}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-gray-900 mb-4">Recent Activity</h4>
              {mockPokeHistory.length > 0 ? (
                <div className="space-y-3">
                  {mockPokeHistory.map((poke, index) => {
                    const style = pokeStyles.find((s) => s.id === poke.style) || pokeStyles[0];
                    const HistoryIcon = style.icon;

                    return (
                      <motion.div
                        key={poke.id}
                        className="flex items-center gap-3 p-4 rounded-xl bg-[#F4F4F4]"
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
                          <p className="text-gray-900 truncate">{poke.username}</p>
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
                            <span className="text-gray-500 text-xs">{poke.time}</span>
                          </div>
                        </div>

                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${style.gradient} flex items-center justify-center flex-shrink-0`}>
                          <HistoryIcon className="w-5 h-5 text-white" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Zap className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No activity yet</p>
                  <p className="text-gray-400 text-sm">Start sending signals to see your history</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
