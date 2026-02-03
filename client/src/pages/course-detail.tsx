import { useCourse } from "@/hooks/use-courses";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useRoute } from "wouter";
import { ArrowLeft, PlayCircle, Clock, BookOpen, CheckCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function CourseDetailPage() {
  const [, params] = useRoute("/courses/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: course, isLoading } = useCourse(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex">
        <Sidebar />
        <div className="flex-1 md:ml-64 p-8">
           <Skeleton className="h-8 w-1/3 mb-4" />
           <Skeleton className="h-64 w-full mb-8 rounded-2xl" />
           <div className="space-y-4">
             <Skeleton className="h-20 w-full" />
             <Skeleton className="h-20 w-full" />
             <Skeleton className="h-20 w-full" />
           </div>
        </div>
      </div>
    );
  }

  if (!course) return <div>Course not found</div>;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <MobileNav />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto animate-fade-in">
            <Link href="/courses" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Courses
            </Link>

            {/* Course Hero */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white mb-8 shadow-xl">
               {/* abstract technology background */}
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80"
                alt="Course Hero"
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
              
              <div className="relative z-10 p-8 md:p-12 max-w-2xl">
                <div className="flex items-center gap-2 text-indigo-300 font-medium mb-4">
                  <span className="bg-indigo-500/20 px-3 py-1 rounded-full text-xs uppercase tracking-wider">Course</span>
                  <span>•</span>
                  <span>{course.lessons.length} Lessons</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-display font-bold mb-4 leading-tight">
                  {course.title}
                </h1>
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-white/90 font-semibold shadow-lg shadow-white/10">
                    Start Learning
                  </Button>
                  <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 hover:text-white">
                    View Syllabus
                  </Button>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Lessons</p>
                    <p className="font-bold">{course.lessons.length}</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border/50 bg-card/50">
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="font-bold">4h 30m</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lessons List */}
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold">Course Content</h2>
              <div className="space-y-3">
                {course.lessons.sort((a, b) => a.order - b.order).map((lesson, index) => (
                  <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
                    <div className="group bg-card border border-border/50 hover:border-primary/30 p-4 rounded-xl flex items-center gap-4 transition-all duration-200 hover:shadow-md cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Video • 15 mins
                        </p>
                      </div>
                      <div className="text-muted-foreground group-hover:text-primary transition-colors">
                        {index === 0 ? (
                           <PlayCircle className="w-6 h-6" />
                        ) : (
                           <div className="w-6 h-6 rounded-full border-2 border-muted group-hover:border-primary/30" />
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
