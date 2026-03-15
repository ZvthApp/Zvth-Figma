import { motion } from "motion/react";
import { X, Coins, DollarSign, TrendingUp, Sparkles, Gift, Zap, Crown } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface CoinsWalletScreenProps {
  onCancel: () => void;
}

const coinActions = [
  {
    id: "boost-profile",
    title: "Boost Profile",
    description: "Increase visibility for 24 hours",
    cost: 50,
    icon: TrendingUp,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    id: "highlight-post",
    title: "Highlight Post",
    description: "Feature your post at the top",
    cost: 30,
    icon: Sparkles,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    id: "special-zvth",
    title: "Special Zvth",
    description: "Send animated Zvth with effects",
    cost: 10,
    icon: Zap,
    color: "text-[#FF9F4A]",
    bgColor: "bg-[#FF9F4A]/10",
  },
  {
    id: "creator-badge",
    title: "Premium Badge",
    description: "Unlock premium creator status",
    cost: 100,
    icon: Crown,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
];

const moneyActions = [
  {
    id: "super-boost",
    title: "Super Boost",
    description: "7-day profile boost + analytics",
    cost: 2.99,
    icon: TrendingUp,
    color: "text-green-500",
    bgColor: "bg-green-50",
    popular: true,
  },
  {
    id: "featured-creator",
    title: "Featured Creator",
    description: "Get featured on explore page",
    cost: 4.99,
    icon: Sparkles,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    id: "verified-badge",
    title: "Verified Badge",
    description: "Get the verified checkmark",
    cost: 9.99,
    icon: Crown,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
];

const earnCoinsWays = [
  { title: "Daily login", coins: "+5 coins", icon: Gift },
  { title: "Post content", coins: "+10 coins", icon: Sparkles },
  { title: "Get 100 likes", coins: "+20 coins", icon: TrendingUp },
  { title: "Complete profile", coins: "+15 coins", icon: Crown },
];

export function CoinsWalletScreen({ onCancel }: CoinsWalletScreenProps) {
  const [activeTab, setActiveTab] = useState<"coins" | "money">("coins");
  const [walletBalance] = useState(250);

  const handlePurchase = (itemTitle: string, cost: number | string) => {
    toast.success(`Purchased: ${itemTitle}`, {
      description: `Cost: ${typeof cost === "number" && cost < 100 ? `${cost} coins` : `$${cost}`}`,
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <h3 className="text-gray-900">Wallet</h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Wallet Balance */}
      <motion.div
        className="bg-gradient-to-br from-[#FF9F4A] to-[#FFB347] p-6 mx-4 my-4 rounded-2xl shadow-lg"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-2">
          <p className="text-white/80">Your Balance</p>
          <Coins className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-white mb-4">{walletBalance} Coins</h1>
        
        <div className="flex gap-3">
          <Button className="flex-1 bg-white/20 hover:bg-white/30 text-white rounded-xl h-10 backdrop-blur-sm border border-white/30">
            <Coins className="w-4 h-4 mr-2" />
            Buy Coins
          </Button>
          <Button className="flex-1 bg-white text-[#FF9F4A] hover:bg-white/90 rounded-xl h-10">
            <Gift className="w-4 h-4 mr-2" />
            Earn Free
          </Button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100 px-4">
        <button
          onClick={() => setActiveTab("coins")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "coins"
              ? "text-[#FF9F4A]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Coins className="w-4 h-4 inline mr-2" />
          Coin Actions
          {activeTab === "coins" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="walletTabIndicator"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab("money")}
          className={`flex-1 py-3 px-4 transition-colors relative ${
            activeTab === "money"
              ? "text-[#FF9F4A]"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <DollarSign className="w-4 h-4 inline mr-2" />
          Premium
          {activeTab === "money" && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF9F4A]"
              layoutId="walletTabIndicator"
            />
          )}
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 pb-20">
        {activeTab === "coins" ? (
          <>
            {/* Coin Actions */}
            <motion.div
              className="space-y-3 mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {coinActions.map((action, index) => {
                const Icon = action.icon;
                const canAfford = walletBalance >= action.cost;

                return (
                  <motion.div
                    key={action.id}
                    className={`p-4 rounded-2xl border-2 transition-all ${
                      canAfford
                        ? "bg-white border-gray-200 hover:border-[#FF9F4A] hover:shadow-md"
                        : "bg-gray-50 border-gray-100 opacity-60"
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={canAfford ? { scale: 1.02 } : {}}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl ${action.bgColor} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 ${action.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-gray-900 mb-1">{action.title}</h4>
                        <p className="text-gray-600 text-sm">
                          {action.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-4 h-4 text-[#FF9F4A]" />
                        <span className="text-[#FF9F4A]">{action.cost} coins</span>
                      </div>
                      <Button
                        onClick={() => handlePurchase(action.title, action.cost)}
                        disabled={!canAfford}
                        className={`px-4 py-2 rounded-lg transition-all ${
                          canAfford
                            ? "bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white"
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        }`}
                      >
                        {canAfford ? "Use" : "Insufficient"}
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Earn Coins Section */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="text-gray-900 mb-4 flex items-center gap-2">
                <Gift className="w-5 h-5 text-[#FF9F4A]" />
                Earn Free Coins
              </h4>
              <div className="space-y-2">
                {earnCoinsWays.map((way, index) => {
                  const Icon = way.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F4F4F4]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#FF9F4A]/10 flex items-center justify-center">
                          <Icon className="w-4 h-4 text-[#FF9F4A]" />
                        </div>
                        <span className="text-gray-900">{way.title}</span>
                      </div>
                      <span className="text-[#FF9F4A]">{way.coins}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </>
        ) : (
          <>
            {/* Premium Money Actions */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {moneyActions.map((action, index) => {
                const Icon = action.icon;

                return (
                  <motion.div
                    key={action.id}
                    className="relative p-4 rounded-2xl border-2 bg-white border-gray-200 hover:border-[#FF9F4A] hover:shadow-md transition-all"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    {action.popular && (
                      <div className="absolute top-3 right-3">
                        <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                          Popular
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl ${action.bgColor} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-6 h-6 ${action.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-gray-900 mb-1">{action.title}</h4>
                        <p className="text-gray-600 text-sm">
                          {action.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-600" />
                        <span className="text-green-600">${action.cost}</span>
                        <span className="text-gray-400 text-sm">USD</span>
                      </div>
                      <Button
                        onClick={() => handlePurchase(action.title, action.cost)}
                        className="px-6 py-2 bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-lg transition-all"
                      >
                        Purchase
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Info Box */}
            <motion.div
              className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-blue-900 text-sm">
                💡 <strong>All prices are one-time payments.</strong> Boost your profile and unlock premium features at affordable rates.
              </p>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
