import { motion } from "motion/react";
import { Smartphone, User, ArrowRight, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner@2.0.3";

interface LoginScreenOTPProps {
  onLogin: () => void;
}

export function LoginScreenOTP({ onLogin }: LoginScreenOTPProps) {
  const [loginMethod, setLoginMethod] = useState<"mobile" | "userid">("mobile");
  const [identifier, setIdentifier] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const otpInputs = useRef<(HTMLInputElement | null)[]>([]);

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleSendOTP = () => {
    if (!identifier) {
      toast.error("Please enter your " + (loginMethod === "mobile" ? "mobile number" : "user ID"));
      return;
    }

    if (loginMethod === "mobile" && !/^\d{10}$/.test(identifier)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    setStep("otp");
    setResendTimer(30);
    toast.success("OTP sent successfully!", {
      description: `Check your ${loginMethod === "mobile" ? "SMS" : "registered email"}`,
    });
  };

  const handleOTPChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }

    // Auto-verify when all filled
    if (newOtp.every((digit) => digit !== "") && index === 5) {
      setTimeout(() => handleVerifyOTP(newOtp.join("")), 300);
    }
  };

  const handleOTPKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOTP = (otpValue: string) => {
    // Simulate OTP verification
    if (otpValue === "123456" || otpValue.length === 6) {
      toast.success("Verification successful! 🎉");
      setTimeout(() => onLogin(), 500);
    } else {
      toast.error("Invalid OTP. Please try again.");
      setOtp(["", "", "", "", "", ""]);
      otpInputs.current[0]?.focus();
    }
  };

  const handleResendOTP = () => {
    if (resendTimer > 0) return;

    setIsResending(true);
    setTimeout(() => {
      setResendTimer(30);
      setIsResending(false);
      toast.success("OTP resent successfully!");
    }, 1000);
  };

  const handleBack = () => {
    setStep("input");
    setOtp(["", "", "", "", "", ""]);
    setResendTimer(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FF6B6B]/5 via-white to-[#A2D2FF]/5 flex flex-col justify-between p-6 pt-safe pb-safe">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br from-[#FF6B6B]/20 to-[#FF9F4A]/20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-gradient-to-br from-[#A2D2FF]/20 to-[#CDB4DB]/20 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-center">
        {/* Logo */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
        >
          <div className="w-24 h-24 mx-auto mb-4 rounded-3xl bg-gradient-to-br from-[#FF6B6B] to-[#FF9F4A] flex items-center justify-center shadow-2xl">
            <h1 className="text-white">Z</h1>
          </div>
          <h2 className="text-gray-900 mb-2">Welcome to Zvth</h2>
          <p className="text-gray-600">Show your vibe to the world</p>
        </motion.div>

        {step === "input" ? (
          /* Step 1: Input Identifier */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Login Method Toggle */}
            <div className="flex gap-3 p-1.5 bg-gray-100 rounded-xl">
              <button
                onClick={() => setLoginMethod("mobile")}
                className={`flex-1 py-3 px-4 rounded-lg transition-all ${
                  loginMethod === "mobile"
                    ? "bg-white shadow-md text-gray-900"
                    : "text-gray-600"
                }`}
              >
                <Smartphone className="w-4 h-4 inline mr-2" />
                Mobile
              </button>
              <button
                onClick={() => setLoginMethod("userid")}
                className={`flex-1 py-3 px-4 rounded-lg transition-all ${
                  loginMethod === "userid"
                    ? "bg-white shadow-md text-gray-900"
                    : "text-gray-600"
                }`}
              >
                <User className="w-4 h-4 inline mr-2" />
                User ID
              </button>
            </div>

            {/* Input Field */}
            <div>
              <label className="block text-gray-900 mb-2">
                {loginMethod === "mobile" ? "Mobile Number" : "User ID"}
              </label>
              <div className="relative">
                <Input
                  type={loginMethod === "mobile" ? "tel" : "text"}
                  placeholder={
                    loginMethod === "mobile" ? "Enter 10-digit mobile number" : "Enter your User ID"
                  }
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  maxLength={loginMethod === "mobile" ? 10 : undefined}
                  className="w-full h-14 px-4 pr-12 rounded-xl border-2 border-gray-200 focus:border-[#FF9F4A] transition-colors"
                />
                {loginMethod === "mobile" && identifier.length > 0 && (
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                    {identifier.length}/10
                  </span>
                )}
              </div>
            </div>

            {/* Send OTP Button */}
            <Button
              onClick={handleSendOTP}
              className="w-full h-14 bg-gradient-to-r from-[#FF6B6B] to-[#FF9F4A] hover:from-[#FF6B6B]/90 hover:to-[#FF9F4A]/90 text-white rounded-xl transition-all shadow-lg"
            >
              Send OTP
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            {/* Terms */}
            <p className="text-center text-gray-500 text-sm">
              By continuing, you agree to our{" "}
              <button className="text-[#FF9F4A] underline">Terms of Service</button> and{" "}
              <button className="text-[#FF9F4A] underline">Privacy Policy</button>
            </p>
          </motion.div>
        ) : (
          /* Step 2: OTP Verification */
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center mb-6">
              <h3 className="text-gray-900 mb-2">Enter OTP</h3>
              <p className="text-gray-600 text-sm">
                Code sent to{" "}
                <span className="text-[#FF9F4A]">
                  {loginMethod === "mobile" ? identifier : `User ID: ${identifier}`}
                </span>
              </p>
            </div>

            {/* OTP Input Boxes */}
            <div className="flex justify-center gap-3 mb-8">
              {otp.map((digit, index) => (
                <motion.input
                  key={index}
                  ref={(el) => (otpInputs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOTPChange(index, e.target.value)}
                  onKeyDown={(e) => handleOTPKeyDown(index, e)}
                  className="w-12 h-14 text-center text-2xl border-2 rounded-xl transition-all focus:border-[#FF9F4A] focus:outline-none"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                />
              ))}
            </div>

            {/* Resend OTP */}
            <div className="text-center">
              {resendTimer > 0 ? (
                <motion.p
                  className="text-gray-600 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  Resend OTP in{" "}
                  <span className="text-[#FF9F4A]">{resendTimer}s</span>
                </motion.p>
              ) : (
                <Button
                  onClick={handleResendOTP}
                  disabled={isResending}
                  className="text-[#FF9F4A] hover:text-[#FF9F4A]/80 underline"
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Resending...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Resend OTP
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Timer Animation */}
            {resendTimer > 0 && (
              <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#FF6B6B] to-[#FF9F4A]"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 30, ease: "linear" }}
                />
              </div>
            )}

            {/* Back Button */}
            <Button
              onClick={handleBack}
              className="w-full h-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all"
            >
              Change {loginMethod === "mobile" ? "Number" : "User ID"}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
