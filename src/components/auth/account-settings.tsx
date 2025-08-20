import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { LogOut, Settings, Edit3 } from "lucide-react";

interface AccountSettingsProps {
  onLogout: () => void;
}

export function AccountSettings({ onLogout }: AccountSettingsProps) {
  // Mock user data - in a real app this would come from authentication context
  const user = {
    name: "Marry Doe",
    email: "Marry@Gmail.Com",
    avatar: "/lovable-uploads/4fe718c2-2286-4aea-9ad0-7c1dc8614bb7.png", // Using the uploaded image
    initials: "MD"
  };

  return (
    <div className="min-h-screen bg-gradient-secondary p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-cyber rounded-full opacity-10 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-primary rounded-full opacity-8 blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-cyber rounded-full flex items-center justify-center shadow-neon">
            <span className="text-lg font-bold font-display text-primary-foreground">P</span>
          </div>
          <span className="text-2xl font-bold font-display bg-gradient-cyber bg-clip-text text-transparent">PopX</span>
        </div>
        
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            onClick={onLogout}
            className="gap-2 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-smooth border-border/50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto relative z-10">
        <Card className="shadow-neon border-primary/20 bg-gradient-card backdrop-blur-sm overflow-hidden">
          <CardHeader className="border-b border-border/30">
            <CardTitle className="text-xl font-bold font-display flex items-center gap-2 bg-gradient-cyber bg-clip-text text-transparent">
              <Settings className="h-5 w-5 text-primary" />
              Account Settings
            </CardTitle>
          </CardHeader>
          
          <CardContent className="p-8">
            {/* Profile Section */}
            <div className="flex items-start gap-6 mb-8">
              <div className="relative">
                <Avatar className="h-20 w-20 shadow-neon border-2 border-primary/30">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-gradient-cyber text-primary-foreground text-xl font-bold">
                    {user.initials}
                  </AvatarFallback>
                </Avatar>
                {/* Status indicator */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-primary rounded-full border-2 border-card flex items-center justify-center shadow-neon">
                  <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                </div>
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-bold font-display">{user.name}</h2>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-muted-foreground font-medium">{user.email}</p>
              </div>
            </div>

            {/* User Description */}
            <div className="space-y-4">
              <div className="bg-accent/30 rounded-xl p-6 border border-accent/50">
                <h3 className="font-semibold mb-3 text-accent-foreground">Welcome to Your PopX Account</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You have successfully logged into your PopX account. Your profile is now active and ready to use. 
                  You can manage your account settings, update your personal information, and customize your experience 
                  from this dashboard. Thank you for choosing PopX for your authentication needs.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="text-center p-4 bg-card border border-border/50 rounded-xl">
                  <div className="text-2xl font-bold text-primary">24</div>
                  <div className="text-sm text-muted-foreground">Days Active</div>
                </div>
                <div className="text-center p-4 bg-card border border-border/50 rounded-xl">
                  <div className="text-2xl font-bold text-primary">12</div>
                  <div className="text-sm text-muted-foreground">Logins</div>
                </div>
                <div className="text-center p-4 bg-card border border-border/50 rounded-xl">
                  <div className="text-2xl font-bold text-primary">3</div>
                  <div className="text-sm text-muted-foreground">Projects</div>
                </div>
              </div>

              {/* Account Actions */}
              <div className="pt-6 border-t border-border/30">
                <h4 className="font-semibold mb-4">Account Actions</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button variant="outline" className="justify-start gap-2 h-12 border-border/50 hover:border-primary/30 hover:shadow-soft">
                    <Edit3 className="h-4 w-4" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" className="justify-start gap-2 h-12 border-border/50 hover:border-primary/30 hover:shadow-soft">
                    <Settings className="h-4 w-4" />
                    Preferences
                  </Button>
                </div>
              </div>
              
              {/* Copyright Footer */}
              <div className="pt-6 border-t border-border/30 text-center">
                <p className="text-xs text-muted-foreground">
                  © 2024 Gautam Pandey - All rights reserved
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}