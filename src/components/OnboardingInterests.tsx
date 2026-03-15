import { motion } from "motion/react";
import { Film, Music, Calendar, Users, Sparkles, Camera, Heart, Palette } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface OnboardingInterestsProps {
  onComplete: (interests: string[]) => void;
}

const interestOptions = [
  { id: "films", label: "Short Films", icon: Film, color: "from-[#FF6B6B] to-[#EF4444]" },
  { id: "music", label: "Music", icon: Music, color: "from-[#8B5CF6] to-[#CDB4DB]" },
  { id: "events", label: "Live Events", icon: Calendar, color: "from-[#10B981] to-[#3B82F6]" },
  { id: "creators", label: "Creators", icon: Users, color: "from-[#FF9F4A] to-[#FFD6A5]" },
  { id: "art", label: "Art & Design", icon: Palette, color: "from-[#A2D2FF] to-[#CDB4DB]" },
  { id: "photography", label: "Photography", icon: Camera, color: "from-[#F59E0B] to-[#FFD6A5]" },
  { id: "dance", label: "Dance", icon: Sparkles, color: "from-[#FF6B6B] to-[#FF9F4A]" },
  { id: "lifestyle", label: "Lifestyle", icon: Heart, color: "from-[#CDB4DB] to-[#FFD6A5]" },
];

export function OnboardingInterests({ onComplete }: OnboardingInterestsProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedInterests.length >= 3) {
      onComplete(selectedInterests);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6B6B]/10 via-white to-[#A2D2FF]/10 flex flex-col p-6 pt-safe pb-safe">
      {/* Header */}
      <motion.div
        className="text-center mb-8 mt-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#FF6B6B] to-[#FF9F4A] flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-gray-900 mb-2">What interests you?</h1>
        <p className="text-gray-600">
          Select at least 3 topics to personalize your feed
        </p>
        <p className="text-[#FF9F4A] text-sm mt-2">
          {selectedInterests.length}/3 selected
        </p>
      </motion.div>

      {/* Interest Grid */}
      <div className="flex-1 grid grid-cols-2 gap-3 mb-6">
        {interestOptions.map((interest, index) => {
          const Icon = interest.icon;
          const isSelected = selectedInterests.includes(interest.id);

          return (
            <motion.button
              key={interest.id}
              onClick={() => toggleInterest(interest.id)}
              className={`relative p-6 rounded-2xl border-2 transition-all overflow-hidden ${
                isSelected
                  ? "border-[#FF9F4A] bg-white shadow-lg"
                  : "border-gray-200 bg-white/80 hover:border-gray-300"
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Gradient background when selected */}
              {isSelected && (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${interest.color} opacity-10`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <div className="relative z-10 flex flex-col items-center gap-3">
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    isSelected
                      ? `bg-gradient-to-br ${interest.color}`
                      : "bg-gray-100"
                  }`}
                >
                  <Icon
                    className={`w-7 h-7 ${
                      isSelected ? "text-white" : "text-gray-600"
                    }`}
                  />
                </div>
                <p
                  className={`text-center transition-colors ${
                    isSelected ? "text-gray-900" : "text-gray-700"
                  }`}
                >
                  {interest.label}
                </p>

                {/* Checkmark */}
                {isSelected && (
                  <motion.div
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#FF9F4A] flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.3 }}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          onClick={handleContinue}
          disabled={selectedInterests.length < 3}
          className={`w-full h-14 rounded-xl transition-all ${
            selectedInterests.length >= 3
              ? "bg-gradient-to-r from-[#FF6B6B] to-[#FF9F4A] hover:from-[#FF6B6B]/90 hover:to-[#FF9F4A]/90 text-white shadow-lg"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {selectedInterests.length >= 3 ? "Continue" : "Select at least 3"}
        </Button>
      </motion.div>
    </div>
  );
}
