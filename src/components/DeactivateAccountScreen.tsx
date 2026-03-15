import { motion } from "motion/react";
import { Pause, X, Clock, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface DeactivateAccountScreenProps {
  onCancel: () => void;
  onConfirmDeactivate?: (duration: number) => void;
}

const deactivationOptions = [
  { id: "7days", label: "7 Days", days: 7, icon: Clock },
  { id: "30days", label: "30 Days", days: 30, icon: Calendar },
  { id: "custom", label: "Custom Duration", days: 0, icon: Calendar },
];

export function DeactivateAccountScreen({ onCancel, onConfirmDeactivate }: DeactivateAccountScreenProps) {
  const [selectedOption, setSelectedOption] = useState("7days");
  const [customDays, setCustomDays] = useState(14);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDeactivate = () => {
    setIsProcessing(true);
    
    const duration = selectedOption === "custom" 
      ? customDays 
      : deactivationOptions.find(o => o.id === selectedOption)?.days || 7;

    setTimeout(() => {
      toast.success(`Account will be deactivated for ${duration} days`, {
        description: "You can reactivate anytime by logging back in",
      });
      onConfirmDeactivate?.(duration);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <h3 className="text-gray-900">Deactivate Account</h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {/* Icon */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-[#FF9F4A]/10 flex items-center justify-center">
            <Pause className="w-10 h-10 text-[#FF9F4A]" />
          </div>
        </motion.div>

        {/* Title & Description */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-center text-gray-900 mb-3">
            Take a break without losing data
          </h2>
          <p className="text-center text-gray-600">
            Your profile, posts, and data will be preserved. You can reactivate anytime by simply logging back in.
          </p>
        </motion.div>

        {/* What Happens Section */}
        <motion.div
          className="mb-8 p-4 rounded-xl bg-[#F4F4F4]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-gray-900 mb-3">While your account is on hold:</h4>
          <div className="space-y-2">
            {[
              "Your profile won't be visible to others",
              "You won't receive notifications",
              "All your data remains safely stored",
              "You can reactivate anytime",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F4A] mt-2" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Duration Options */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h4 className="text-gray-900 mb-4">Choose deactivation duration:</h4>
          <div className="space-y-3">
            {deactivationOptions.map((option, index) => {
              const Icon = option.icon;
              const isSelected = selectedOption === option.id;

              return (
                <motion.button
                  key={option.id}
                  onClick={() => setSelectedOption(option.id)}
                  className={`w-full p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? "border-[#FF9F4A] bg-[#FF9F4A]/5"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isSelected ? "bg-[#FF9F4A]" : "bg-gray-100"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 ${
                            isSelected ? "text-white" : "text-gray-600"
                          }`}
                        />
                      </div>
                      <div className="text-left">
                        <p
                          className={`${
                            isSelected ? "text-[#FF9F4A]" : "text-gray-900"
                          }`}
                        >
                          {option.label}
                        </p>
                        {option.days > 0 && (
                          <p className="text-gray-500 text-sm">
                            {option.days} days break
                          </p>
                        )}
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected
                          ? "border-[#FF9F4A] bg-[#FF9F4A]"
                          : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Custom Duration Input */}
        {selectedOption === "custom" && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <label className="block mb-2 text-gray-900">
              Enter number of days:
            </label>
            <input
              type="number"
              min="1"
              max="365"
              value={customDays}
              onChange={(e) => setCustomDays(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#FF9F4A] focus:outline-none transition-colors"
              placeholder="e.g., 14"
            />
            <p className="text-gray-500 text-sm mt-2">
              Maximum 365 days (1 year)
            </p>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Button
            onClick={handleDeactivate}
            disabled={isProcessing}
            className="w-full h-12 bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-xl transition-all"
          >
            <Pause className="w-5 h-5 mr-2" />
            {isProcessing ? "Processing..." : "Put Account on Hold"}
          </Button>

          <Button
            onClick={onCancel}
            className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all"
          >
            Cancel
          </Button>
        </motion.div>

        {/* Reactivation Info */}
        <motion.div
          className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <p className="text-blue-900 text-sm text-center">
            💡 <strong>Reactivate anytime:</strong> Just log back in and your account will be restored instantly
          </p>
        </motion.div>
      </div>
    </div>
  );
}
