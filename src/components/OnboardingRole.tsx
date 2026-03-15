import { motion } from "motion/react";
import { Video, Eye, Users } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface OnboardingRoleProps {
  onComplete: (role: "creator" | "viewer" | "both") => void;
}

const roleOptions = [
  {
    id: "creator" as const,
    label: "Creator",
    description: "I want to share my talents and grow my audience",
    icon: Video,
    gradient: "from-[#FF6B6B] to-[#FF9F4A]",
    features: ["Upload content", "Join events", "Earn coins", "Get verified"],
  },
  {
    id: "viewer" as const,
    label: "Viewer",
    description: "I'm here to discover and enjoy amazing content",
    icon: Eye,
    gradient: "from-[#A2D2FF] to-[#CDB4DB]",
    features: ["Watch content", "Follow creators", "Attend events", "Send Zvth"],
  },
  {
    id: "both" as const,
    label: "Both",
    description: "I want to create content and explore others' work",
    icon: Users,
    gradient: "from-[#8B5CF6] to-[#FF9F4A]",
    features: ["Full creator tools", "Premium features", "Community access", "All benefits"],
  },
];

export function OnboardingRole({ onComplete }: OnboardingRoleProps) {
  const [selectedRole, setSelectedRole] = useState<"creator" | "viewer" | "both" | null>(null);

  const handleContinue = () => {
    if (selectedRole) {
      onComplete(selectedRole);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFD6A5]/10 via-white to-[#CDB4DB]/10 flex flex-col p-6 pt-safe pb-safe">
      {/* Header */}
      <motion.div
        className="text-center mb-8 mt-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#FF9F4A] to-[#FFD6A5] flex items-center justify-center">
          <Users className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-gray-900 mb-2">How will you use Zvth?</h1>
        <p className="text-gray-600">
          Choose your role to customize your experience
        </p>
      </motion.div>

      {/* Role Options */}
      <div className="flex-1 space-y-4 mb-6">
        {roleOptions.map((role, index) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <motion.button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                isSelected
                  ? "border-[#FF9F4A] bg-white shadow-xl"
                  : "border-gray-200 bg-white/80 hover:border-gray-300 hover:shadow-md"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${role.gradient} flex-shrink-0`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-gray-900">{role.label}</h3>
                    {isSelected && (
                      <motion.div
                        className="w-6 h-6 rounded-full bg-[#FF9F4A] flex items-center justify-center"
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
                  <p className="text-gray-600 text-sm">{role.description}</p>
                </div>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2">
                {role.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${role.gradient}`} />
                    <p className="text-gray-700 text-sm">{feature}</p>
                  </div>
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          onClick={handleContinue}
          disabled={!selectedRole}
          className={`w-full h-14 rounded-xl transition-all ${
            selectedRole
              ? "bg-gradient-to-r from-[#FF6B6B] to-[#FF9F4A] hover:from-[#FF6B6B]/90 hover:to-[#FF9F4A]/90 text-white shadow-lg"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {selectedRole ? "Get Started" : "Select a role"}
        </Button>

        <p className="text-center text-gray-500 text-sm mt-4">
          You can always change this later in settings
        </p>
      </motion.div>
    </div>
  );
}
