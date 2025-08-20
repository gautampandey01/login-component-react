import { useState } from "react";
import { WelcomeScreen } from "@/components/auth/welcome-screen";
import { SignInForm } from "@/components/auth/signin-form";
import { SignUpForm } from "@/components/auth/signup-form";
import { AccountSettings } from "@/components/auth/account-settings";

type AuthView = "welcome" | "signin" | "signup" | "dashboard";

const Index = () => {
  const [currentView, setCurrentView] = useState<AuthView>("welcome");

  const renderView = () => {
    switch (currentView) {
      case "signin":
        return <SignInForm onBack={() => setCurrentView("welcome")} onSuccess={() => setCurrentView("dashboard")} />;
      case "signup":
        return <SignUpForm onBack={() => setCurrentView("welcome")} onSuccess={() => setCurrentView("dashboard")} />;
      case "dashboard":
        return <AccountSettings onLogout={() => setCurrentView("welcome")} />;
      default:
        return (
          <WelcomeScreen
            onSignIn={() => setCurrentView("signin")}
            onSignUp={() => setCurrentView("signup")}
          />
        );
    }
  };

  return renderView();
};

export default Index;
