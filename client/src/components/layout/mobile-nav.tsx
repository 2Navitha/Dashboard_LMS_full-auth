import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { 
  Menu,
  LayoutDashboard, 
  BookOpen, 
  User, 
  LogOut, 
  GraduationCap
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function MobileNav() {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/courses", label: "My Courses", icon: BookOpen },
    { href: "/profile", label: "Profile", icon: User },
  ];

  return (
    <div className="md:hidden flex items-center justify-between p-4 bg-background border-b border-border sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
          <GraduationCap className="w-5 h-5" />
        </div>
        <span className="font-display font-bold text-lg">LMS Pro</span>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="w-6 h-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] sm:w-[400px]">
          <SheetHeader className="text-left border-b border-border pb-4 mb-4">
            <SheetTitle className="flex items-center gap-3">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-display font-bold text-xl">LMS Pro</span>
            </SheetTitle>
          </SheetHeader>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-muted/50",
                  isActive ? "bg-primary/5 text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
                )}>
                  <item.icon className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-6 left-6 right-6">
            <div className="mb-4">
              <p className="font-medium text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.username}</p>
            </div>
            <Button 
              variant="outline" 
              className="w-full justify-start gap-3"
              onClick={() => {
                logoutMutation.mutate();
                setOpen(false);
              }}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
