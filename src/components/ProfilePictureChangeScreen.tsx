import { motion } from "motion/react";
import { Upload, X, ZoomIn, ZoomOut, RotateCw, Check } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useRef } from "react";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Slider } from "./ui/slider";

interface ProfilePictureChangeScreenProps {
  currentImage?: string;
  onCancel: () => void;
  onSave?: (newImage: string) => void;
}

export function ProfilePictureChangeScreen({
  currentImage = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
  onCancel,
  onSave,
}: ProfilePictureChangeScreenProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [zoom, setZoom] = useState([100]);
  const [rotation, setRotation] = useState(0);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      toast.error("Invalid file type", {
        description: "Please upload JPG or PNG files only",
      });
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File too large", {
        description: "Maximum file size is 5MB",
      });
      return;
    }

    // Read and display the image
    const reader = new FileReader();
    reader.onload = (event) => {
      setSelectedImage(event.target?.result as string);
      toast.success("Image selected successfully!");
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!selectedImage) {
      toast.error("Please select an image first");
      return;
    }

    setUploading(true);
    
    // Simulate upload
    setTimeout(() => {
      toast.success("Profile picture updated!", {
        description: "Your new photo is now live",
      });
      onSave?.(selectedImage);
      setUploading(false);
    }, 2000);
  };

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const displayImage = selectedImage || currentImage;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <h3 className="text-gray-900">Change Profile Picture</h3>
        <button
          onClick={onCancel}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-auto p-6">
        {/* Profile Picture Preview */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
        >
          <div className="relative">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#FF9F4A]/20 bg-gray-100">
              <div
                className="w-full h-full"
                style={{
                  transform: `scale(${zoom[0] / 100}) rotate(${rotation}deg)`,
                  transition: "transform 0.3s ease",
                }}
              >
                <ImageWithFallback
                  src={displayImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Upload button overlay */}
            <motion.button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-2 right-2 w-12 h-12 bg-[#FF9F4A] rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Upload className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </motion.div>

        {/* File Input (Hidden) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Upload Info */}
        <motion.div
          className="mb-8 p-4 rounded-xl bg-[#F4F4F4]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h4 className="text-gray-900 mb-3">Upload Requirements:</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F4A]" />
              <p className="text-gray-700">
                <strong>File formats:</strong> JPG, PNG
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F4A]" />
              <p className="text-gray-700">
                <strong>Maximum size:</strong> 5 MB
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#FF9F4A]" />
              <p className="text-gray-700">
                <strong>Recommended:</strong> Square image, at least 400x400px
              </p>
            </div>
          </div>
        </motion.div>

        {/* Editing Tools */}
        {selectedImage && (
          <motion.div
            className="space-y-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* Zoom Control */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-gray-900 flex items-center gap-2">
                  <ZoomIn className="w-4 h-4 text-[#FF9F4A]" />
                  Zoom
                </label>
                <span className="text-gray-600">{zoom[0]}%</span>
              </div>
              <Slider
                value={zoom}
                onValueChange={setZoom}
                min={50}
                max={200}
                step={1}
                className="w-full"
              />
            </div>

            {/* Rotate Button */}
            <div className="flex items-center gap-3">
              <Button
                onClick={handleRotate}
                className="flex-1 h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all"
              >
                <RotateCw className="w-5 h-5 mr-2" />
                Rotate 90°
              </Button>
              <div className="text-gray-600 text-sm">
                {rotation}°
              </div>
            </div>
          </motion.div>
        )}

        {/* Upload Progress */}
        {uploading && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-[#FF9F4A]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2 }}
              />
            </div>
            <p className="text-center text-gray-600 text-sm mt-2">
              Uploading your profile picture...
            </p>
          </motion.div>
        )}

        {/* Action Buttons */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={handleSave}
            disabled={!selectedImage || uploading}
            className={`w-full h-12 rounded-xl transition-all ${
              selectedImage && !uploading
                ? "bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            <Check className="w-5 h-5 mr-2" />
            {uploading ? "Uploading..." : "Save Profile Picture"}
          </Button>

          <Button
            onClick={onCancel}
            className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all"
          >
            Cancel
          </Button>
        </motion.div>

        {/* Quick Upload Button */}
        {!selectedImage && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-12 border-2 border-dashed border-[#FF9F4A] bg-[#FF9F4A]/5 hover:bg-[#FF9F4A]/10 text-[#FF9F4A] rounded-xl transition-all"
            >
              <Upload className="w-5 h-5 mr-2" />
              Choose New Photo
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
