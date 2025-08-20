import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SocialLoginButton } from "@/components/ui/social-login-button";
import { useToast } from "@/hooks/use-toast";

interface WelcomeScreenProps {
  onSignIn: () => void;
  onSignUp: () => void;
}

export function WelcomeScreen({ onSignIn, onSignUp }: WelcomeScreenProps) {
  const { toast } = useToast();

  const handleSocialLogin = (provider: string) => {
    toast({
      title: `${provider} Login`,
      description: "Social login integration would be implemented here",
      className: "bg-primary text-primary-foreground",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-secondary flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-cyber rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-primary rounded-full opacity-15 blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>
      
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      
      <Card className="w-full max-w-md shadow-neon border-primary/20 bg-gradient-card backdrop-blur-sm overflow-hidden relative z-10">
        <CardContent className="p-8 text-center space-y-8">
          {/* Logo/Icon */}
          <div className="mx-auto w-20 h-20 bg-gradient-cyber rounded-full flex items-center justify-center shadow-neon animate-pulse">
            <span className="text-3xl font-bold font-display text-primary-foreground">1</span>
          </div>
          
          {/* Welcome Text */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold font-display tracking-tight bg-gradient-cyber bg-clip-text text-transparent">
              Welcome to PopX
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Experience the future of secure authentication with advanced form validation and cutting-edge design.
            </p>
          </div>
          
          {/* Social Login Options */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Sign in with</p>
            <div className="flex justify-center gap-4">
              <SocialLoginButton 
                provider="google" 
                onClick={() => handleSocialLogin("Google")} 
              />
              <SocialLoginButton 
                provider="github" 
                onClick={() => handleSocialLogin("GitHub")} 
              />
              <SocialLoginButton 
                provider="other" 
                onClick={() => handleSocialLogin("Other Platform")} 
              />
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border/30"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-4 text-muted-foreground">or continue with email</span>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={onSignUp}
              variant="default"
              size="lg"
              className="w-full bg-gradient-cyber hover:shadow-neon transition-smooth font-medium border-0 text-primary-foreground"
            >
              Create Account
            </Button>
            <Button 
              onClick={onSignIn}
              variant="outline"
              size="lg"
              className="w-full font-medium transition-smooth hover:bg-accent hover:border-primary/30 hover:shadow-soft border-border/50"
            >
              Already Registered? Login
            </Button>
          </div>

          {/* Terms and Sign Up Link */}
          <div className="space-y-3 text-xs text-muted-foreground">
            <p>
              Don't have an Account?{" "}
              <Button 
                variant="link" 
                className="p-0 h-auto text-primary hover:text-primary-glow font-medium text-xs"
                onClick={onSignUp}
              >
                Create new now!
              </Button>
            </p>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="link" className="p-0 h-auto text-xs text-muted-foreground hover:text-primary underline">
                  Terms & Conditions
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-gradient-card border-primary/20">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold font-display text-primary">Terms & Conditions</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">1. Acceptance of Terms</h3>
                    <p>By accessing and using PopX authentication services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. These terms constitute a legally binding agreement between you and PopX.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">2. User Account Security</h3>
                    <p>You are responsible for maintaining the confidentiality of your account credentials. PopX employs industry-standard encryption and security measures to protect your data. You must immediately notify us of any unauthorized access to your account.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">3. Data Privacy and Protection</h3>
                    <p>PopX is committed to protecting your privacy. We collect and process personal information in accordance with our Privacy Policy and applicable data protection laws including GDPR and CCPA. Your data is encrypted both in transit and at rest.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">4. Acceptable Use Policy</h3>
                    <p>Users must not engage in any activity that could harm our services or other users. This includes but is not limited to: unauthorized access attempts, spam, malware distribution, or any illegal activities. Violation may result in immediate account termination.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">5. Service Availability</h3>
                    <p>While we strive for 99.9% uptime, PopX does not guarantee uninterrupted service availability. We reserve the right to perform maintenance and updates that may temporarily affect service access.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">6. Limitation of Liability</h3>
                    <p>PopX shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability is limited to the amount paid for services in the preceding 12 months.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">7. Intellectual Property</h3>
                    <p>All content, features, and functionality of PopX services are owned by PopX and are protected by international copyright, trademark, and other intellectual property laws.</p>
                  </section>
                  
                  <section>
                    <h3 className="font-semibold text-foreground mb-2">8. Updates to Terms</h3>
                    <p>We reserve the right to modify these terms at any time. Users will be notified of significant changes via email or platform notifications. Continued use constitutes acceptance of updated terms.</p>
                  </section>
                  
                  <div className="pt-4 border-t border-border/30 text-center">
                    <p className="text-xs">Last updated: January 2024</p>
                    <p className="text-xs font-medium">© 2024 PopX. All rights reserved.</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Copyright Footer */}
          <div className="pt-4 border-t border-border/30">
            <p className="text-xs text-muted-foreground">
              © 2024 Gautam Pandey - All rights reserved
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}