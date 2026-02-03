import { useAuth } from "@/hooks/use-auth";
import { useCourses } from "@/hooks/use-courses";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { BookOpen, Clock, Trophy, TrendingUp, ArrowRight, PlayCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: courses, isLoading } = useCourses();

  // Mock stats
  const stats = [
    { label: "Courses in Progress", value: "4", icon: BookOpen, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Hours Learned", value: "26.5", icon: Clock, color: "text-orange-500", bg: "bg-orange-500/10" },
    { label: "Certificates", value: "2", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { label: "Avg. Score", value: "92%", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <MobileNav />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-display font-bold text-foreground">
                  Welcome back, {user?.name.split(" ")[0]}! 👋
                </h1>
                <p className="text-muted-foreground mt-1">
                  Ready to continue your learning journey?
                </p>
              </div>
              <Button asChild className="shadow-lg shadow-primary/20">
                <Link href="/courses">Browse Courses</Link>
              </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat) => (
                <Card key={stat.label} className="border-border/50 shadow-sm hover:shadow-md transition-all">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                    <h3 className="text-2xl font-bold mt-1 font-display">{stat.value}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Continue Learning Section */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold font-display">Your Courses</h2>
                <Link href="/courses" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="overflow-hidden">
                      <Skeleton className="h-48 w-full" />
                      <div className="p-6 space-y-3">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses?.slice(0, 3).map((course) => (
                    <Card key={course.id} className="group hover:shadow-xl transition-all duration-300 border-border/50 overflow-hidden flex flex-col h-full">
                      <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/5 relative overflow-hidden">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-primary shadow-sm mb-2">
                            Course
                          </span>
                        </div>
                        {/* Unsplash image with fallback */}
                        {/* educational concept abstract */}
                        <img 
                          src={`https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60`}
                          alt={course.title}
                          className="w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <CardHeader className="flex-1">
                        <CardTitle className="line-clamp-2 text-xl font-display group-hover:text-primary transition-colors">
                          {course.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2 mt-2">
                          {course.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0 mt-auto">
                        <Button asChild className="w-full group/btn" variant="secondary">
                          <Link href={`/courses/${course.id}`}>
                            Continue Learning
                            <PlayCircle className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                  {(!courses || courses.length === 0) && (
                    <div className="col-span-full py-12 text-center bg-muted/30 rounded-2xl border border-dashed border-border">
                      <BookOpen className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium text-foreground">No courses yet</h3>
                      <p className="text-muted-foreground mb-4">Start by enrolling in your first course.</p>
                      <Button variant="outline">Browse Catalog</Button>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
