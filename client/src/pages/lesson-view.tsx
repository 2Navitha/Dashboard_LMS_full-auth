import { useLesson } from "@/hooks/use-courses";
import { Sidebar } from "@/components/layout/sidebar";
import { MobileNav } from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { Link, useRoute } from "wouter";
import { ArrowLeft, ChevronRight, CheckCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export default function LessonView() {
  const [, params] = useRoute("/lessons/:id");
  const id = params ? parseInt(params.id) : 0;
  const { data: lesson, isLoading } = useLesson(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col md:flex-row">
        <Sidebar />
        <div className="flex-1 md:ml-64 p-8">
           <Skeleton className="h-8 w-1/3 mb-4" />
           <Skeleton className="h-[400px] w-full mb-8 rounded-2xl" />
           <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!lesson) return <div>Lesson not found</div>;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col">
        <MobileNav />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <Link href={`/courses/${lesson.courseId}`}>
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Course
                </Button>
              </Link>
              
              <div className="flex gap-2">
                 <Button variant="outline" className="gap-2">
                   Next Lesson
                   <ChevronRight className="w-4 h-4" />
                 </Button>
              </div>
            </div>

            <div className="aspect-video bg-black rounded-2xl mb-8 shadow-2xl overflow-hidden relative group">
              {/* Placeholder for video player */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                    <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[20px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                 </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&auto=format&fit=crop&q=80"
                className="w-full h-full object-cover opacity-60"
                alt="Lesson Video Thumbnail"
              />
            </div>

            <div className="prose prose-slate dark:prose-invert max-w-none">
              <h1 className="font-display text-3xl font-bold mb-4">{lesson.title}</h1>
              
              <Card className="p-6 bg-card border-border/50 leading-relaxed">
                 <p>{lesson.content}</p>
                 <p className="mt-4">
                   In this lesson, we will cover the fundamental concepts required to master this topic. 
                   Make sure to take notes and complete the quiz at the end of the section.
                 </p>
                 <h3 className="text-xl font-bold mt-6 mb-2">Key Takeaways</h3>
                 <ul className="list-disc pl-5 space-y-2">
                   <li>Understanding the core principles</li>
                   <li>Applying theory to practice</li>
                   <li>Common pitfalls to avoid</li>
                 </ul>
              </Card>
            </div>
            
            <div className="mt-12 flex justify-center pb-8">
              <Button size="lg" className="px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30">
                <CheckCircle className="w-5 h-5 mr-2" />
                Mark as Complete
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
