import { useState, useEffect } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { LoginScreenOTP } from "./components/LoginScreenOTP";
import { OnboardingInterests } from "./components/OnboardingInterests";
import { OnboardingRole } from "./components/OnboardingRole";
import { HomeFeed } from "./components/HomeFeed";
import { ShortFilms } from "./components/ShortFilms";
import { MusicPlayer } from "./components/MusicPlayer";
import { ProfileScreen } from "./components/ProfileScreen";
import { BottomNavigation } from "./components/BottomNavigation";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner@2.0.3";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<"interests" | "role" | "complete">("interests");
  const [userInterests, setUserInterests] = useState<string[]>([]);
  const [userRole, setUserRole] = useState<"creator" | "viewer" | "both" | null>(null);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    if (!showSplash && !isLoggedIn) {
      // Show splash is complete, show login
    }
  }, [showSplash, isLoggedIn]);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    // User will go through onboarding after login
  };

  const handleInterestsComplete = (interests: string[]) => {
    setUserInterests(interests);
    setOnboardingStep("role");
  };

  const handleRoleComplete = (role: "creator" | "viewer" | "both") => {
    setUserRole(role);
    setOnboardingStep("complete");
    toast.success("Welcome to Zvth! 🎉", {
      description: "Start exploring amazing talents",
    });
  };

  const handleTabChange = (tab: string) => {
    if (tab === "upload") {
      toast.info("Upload Feature", {
        description: "Share your talent with the world!",
      });
      return;
    }
    setActiveTab(tab);
  };

  // Show splash screen
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show login screen
  if (!isLoggedIn) {
    return <LoginScreenOTP onLogin={handleLogin} />;
  }

  // Show onboarding - Interests
  if (onboardingStep === "interests") {
    return <OnboardingInterests onComplete={handleInterestsComplete} />;
  }

  // Show onboarding - Role
  if (onboardingStep === "role") {
    return <OnboardingRole onComplete={handleRoleComplete} />;
  }

  // Main app content
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeFeed />;
      case "films":
        return <ShortFilms />;
      case "music":
        return <MusicPlayer />;
      case "profile":
        return <ProfileScreen />;
      default:
        return <HomeFeed />;
    }
  };

  return (
    <div className="h-screen w-full max-w-md mx-auto bg-white flex flex-col overflow-hidden relative">
      {/* Main content with safe area support */}
      <div className="flex-1 overflow-auto overscroll-contain">
        {renderContent()}
      </div>

      {/* Bottom Navigation with safe area */}
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Toast notifications */}
      <Toaster position="top-center" />
    </div>
  );
}