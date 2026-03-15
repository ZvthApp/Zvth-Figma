import { motion } from "motion/react";
import { AlertTriangle, Trash2, X } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

interface DeleteProfileScreenProps {
  onCancel: () => void;
  onConfirmDelete?: () => void;
}

const dataToBeDeleted = [
  "All posts, photos, and videos",
  "Your followers and following lists",
  "All messages and conversations",
  "Event history and participation records",
  "Music playlists and favorites",
  "Short films and uploaded content",
  "Profile information and settings",
  "Coins and wallet balance",
];

export function DeleteProfileScreen({ onCancel, onConfirmDelete }: DeleteProfileScreenProps) {
  const [confirmChecked, setConfirmChecked] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirmChecked) {
      toast.error("Please confirm you understand this is permanent");
      return;
    }

    setIsDeleting(true);
    
    // Simulate deletion process
    setTimeout(() => {
      toast.success("Account deletion initiated");
      onConfirmDelete?.();
      setIsDeleting(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <h3 className="text-gray-900">Delete Profile</h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {/* Warning Icon */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-red-400" />
          </div>
        </motion.div>

        {/* Warning Message */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-center text-gray-900 mb-3">
            We're sad to see you go
          </h2>
          <p className="text-center text-gray-600">
            Deleting your profile is permanent and cannot be undone. All your data will be removed from our servers.
          </p>
        </motion.div>

        {/* Data Removal List */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-gray-900 mb-4">The following data will be permanently deleted:</h4>
          <div className="space-y-3">
            {dataToBeDeleted.map((item, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-3 p-3 rounded-xl bg-red-50/50 border border-red-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <div className="w-2 h-2 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                <p className="text-gray-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Confirmation Checkbox */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <label className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors">
            <input
              type="checkbox"
              checked={confirmChecked}
              onChange={(e) => setConfirmChecked(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300 text-red-400 focus:ring-red-400 focus:ring-offset-0 mt-0.5 cursor-pointer"
            />
            <span className="text-gray-900">
              I understand this action is permanent and my data cannot be recovered
            </span>
          </label>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <Button
            onClick={handleDelete}
            disabled={!confirmChecked || isDeleting}
            className={`w-full h-12 rounded-xl transition-all ${
              confirmChecked && !isDeleting
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Trash2 className="w-5 h-5 mr-2" />
            {isDeleting ? "Deleting Profile..." : "Delete Profile Permanently"}
          </Button>

          <Button
            onClick={onCancel}
            className="w-full h-12 bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-xl transition-all"
          >
            Cancel - Keep My Account
          </Button>
        </motion.div>

        {/* Help Text */}
        <motion.p
          className="text-center text-gray-500 text-sm mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Need a break instead?{" "}
          <button className="text-[#FF9F4A] underline">
            Deactivate temporarily
          </button>
        </motion.p>
      </div>
    </div>
  );
}
