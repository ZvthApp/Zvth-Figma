import { motion } from "motion/react";
import { Mail, Chrome, Apple } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import zvthLogo from "figma:asset/9e01192205f3695339676b590705c3656629972e.png";

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative orange shapes */}
      <motion.div
        className="absolute top-10 right-10 w-20 h-20 rounded-full bg-[#FF9F4A] opacity-10"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-16 h-16 rounded-lg bg-[#FF9F4A] opacity-10"
        animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div
        className="w-full max-w-md z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src={zvthLogo} alt="Zvth" className="w-24 h-24 sm:w-28 sm:h-28" />
        </div>

        {/* Welcome text */}
        <div className="text-center mb-10">
          <h2 className="text-gray-900 mb-2">Welcome to Zvth</h2>
          <p className="text-gray-600">Show your talent to the world</p>
        </div>

        {/* Social login buttons */}
        <div className="space-y-3 mb-6">
          <Button
            onClick={onLogin}
            className="w-full bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-xl h-12 transition-all active:scale-[0.98]"
          >
            <Chrome className="mr-2 h-5 w-5" />
            Continue with Google
          </Button>

          <Button
            onClick={onLogin}
            className="w-full bg-black hover:bg-black/90 text-white rounded-xl h-12 transition-all active:scale-[0.98]"
          >
            <Apple className="mr-2 h-5 w-5" />
            Continue with Apple
          </Button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-500">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Email form */}
        <div className="space-y-3">
          <Input
            type="email"
            placeholder="Email address"
            className="h-12 rounded-xl bg-[#F4F4F4] border-none"
          />
          <Input
            type="password"
            placeholder="Password"
            className="h-12 rounded-xl bg-[#F4F4F4] border-none"
          />
          <Button
            onClick={onLogin}
            className="w-full bg-[#FF9F4A] hover:bg-[#FF9F4A]/90 text-white rounded-xl h-12 transition-all active:scale-[0.98]"
          >
            <Mail className="mr-2 h-5 w-5" />
            Sign in with Email
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <button className="text-[#FF9F4A] active:opacity-70 transition-opacity" onClick={onLogin}>
            Sign up
          </button>
        </p>
      </motion.div>
    </div>
  );
}