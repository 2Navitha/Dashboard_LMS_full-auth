import { useAuth } from "@/hooks/use-auth";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, Mail, Shield, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <MobileNav />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-3xl mx-auto animate-fade-in space-y-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">Profile Settings</h1>
              <p className="text-muted-foreground mt-1">
                Manage your account information and preferences.
              </p>
            </div>

            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Your public profile details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
                    <AvatarImage src={`https://ui-avatars.com/api/?name=${user?.name}&background=random`} />
                    <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <Button variant="outline">Change Avatar</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="name" defaultValue={user?.name} className="pl-10" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="email" defaultValue={user?.username} className="pl-10" disabled />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Account Role</Label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="role" defaultValue={user?.role} className="pl-10 capitalize" disabled />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button className="shadow-lg shadow-primary/20">Save Changes</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 shadow-sm">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Badges and certificates earned</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 flex flex-col items-center text-center gap-2 w-32">
                    <div className="p-2 bg-primary/10 rounded-full text-primary">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="text-sm font-medium">Early Adopter</span>
                  </div>
                  {/* More badges could go here */}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
