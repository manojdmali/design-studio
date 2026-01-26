import { useState } from "react";
import {
  Home,
  BarChart3,
  Sparkles,
  User,
  Lock,
  ChevronRight,
  CheckCircle2,
  Download,
  Smile,
  Meh,
  Frown,
  Smartphone,
  Heart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/decode-minds-logo.png";
import { cn } from "@/lib/utils";

type Screen = "home" | "assessment" | "reports" | "personal";

export function MobileAppShowcase() {
  const [activeScreen, setActiveScreen] = useState<Screen>("home");

  const screens = [
    { id: "home", label: "Dashboard", icon: Home },
    { id: "assessment", label: "Assessment", icon: Sparkles },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "personal", label: "Growth", icon: User },
  ];

  return (
    <section id="app" className="py-24 md:py-32 relative overflow-hidden bg-gradient-to-b from-background to-secondary/20">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">

          {/* Left Content */}
          <div className="flex-1 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Smartphone className="w-4 h-4" />
              <span>Available on iOS & Android</span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Your Pocket <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple">
                Growth Companion
              </span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              Take assessments, track your mood, and access personalized guidance anytime, anywhere.
              The Decode Minds app is designed to be your safe space for growth.
            </p>

            <div className="flex flex-col gap-4 max-w-sm mx-auto lg:mx-0">
              {[
                "Scientific Psychometric Assessments",
                "Daily Mood & Habit Tracking",
                "Secure Reports & Analytics",
                "Personalized Action Plans",
              ].map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-center gap-4 p-3 rounded-xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-green-600 group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="btn-primary rounded-full px-8 py-6 text-lg shadow-button">
                Download App
              </Button>
              <Button variant="outline" className="rounded-full px-8 py-6 text-lg border-2 hover:bg-muted/50">
                View Demo
              </Button>
            </div>
          </div>

          {/* Right - Interactive Phone Mockup */}
          <div className="relative flex-1 flex justify-center lg:justify-end">
            {/* Phone Frame */}
            <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl border-[4px] border-gray-800 ring-4 ring-gray-900/50 transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
              {/* Dynamic Island / Notch */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-full z-20" />

              {/* Screen Container */}
              <div className="w-full h-full bg-background rounded-[2.5rem] overflow-hidden relative flex flex-col">

                {/* Status Bar */}
                <div className="h-12 w-full bg-background flex items-end justify-between px-6 pb-2 text-[10px] font-medium text-foreground">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-2.5 bg-foreground rounded-[1px]" />
                    <div className="w-0.5 h-2.5 bg-foreground/30 rounded-[1px]" />
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-hidden relative p-4 scrollbar-hide">
                  {activeScreen === "home" && <HomeScreen />}
                  {activeScreen === "assessment" && <AssessmentScreen />}
                  {activeScreen === "reports" && <ReportsScreen />}
                  {activeScreen === "personal" && <PersonalScreen />}
                </div>

                {/* Bottom Navigation */}
                <div className="h-20 bg-card border-t border-border flex items-center justify-around px-2 pb-4">
                  {screens.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveScreen(item.id as Screen)}
                      className={cn(
                        "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300",
                        activeScreen === item.id
                          ? "text-primary -translate-y-2"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      )}
                    >
                      <item.icon className={cn("w-6 h-6", activeScreen === item.id && "fill-current")} />
                      <span className="text-[10px] font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>

              </div>
            </div>

            {/* Floating Elements behind/around phone */}
            <div className="absolute top-20 -right-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-elevated animate-bounce-slow z-30 max-w-[160px] hidden md:block">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-500">
                  <Heart className="w-4 h-4 fill-current" />
                </div>
                <div className="text-xs font-bold">Daily Mood</div>
              </div>
              <div className="flex gap-1 justify-between">
                <div className="w-6 h-8 bg-rose-100 rounded-lg" />
                <div className="w-6 h-8 bg-rose-200 rounded-lg" />
                <div className="w-6 h-8 bg-rose-500 rounded-lg shadow-sm scale-110" />
                <div className="w-6 h-8 bg-rose-200 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeScreen() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg">Hello, Priya! 👋</h3>
          <p className="text-xs text-muted-foreground">Ready for your growth?</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-purple p-0.5">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-primary to-purple p-4 rounded-2xl text-white shadow-lg">
        <h4 className="font-bold text-sm mb-1">Weekly Focus</h4>
        <p className="text-xs opacity-90 mb-3">Complete your Holland Code assessment.</p>
        <div className="w-full h-1.5 bg-white/20 rounded-full mb-1">
          <div className="h-full w-3/4 bg-white rounded-full" />
        </div>
        <p className="text-[10px] text-right">75% Complete</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-card border border-border p-3 rounded-xl shadow-sm">
          <Smile className="w-6 h-6 text-yellow-500 mb-2" />
          <p className="font-bold text-xs">Mood Log</p>
          <p className="text-[10px] text-muted-foreground">Track daily</p>
        </div>
        <div className="bg-card border border-border p-3 rounded-xl shadow-sm">
          <BarChart3 className="w-6 h-6 text-blue-500 mb-2" />
          <p className="font-bold text-xs">Insights</p>
          <p className="text-[10px] text-muted-foreground">View progress</p>
        </div>
      </div>
    </div>
  );
}

function AssessmentScreen() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-1 flex-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-primary" />
        </div>
        <span className="text-xs font-medium">Q3/10</span>
      </div>

      <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
        <p className="font-serif text-lg font-medium leading-relaxed mb-6">
          "I feel energized when I'm solving complex problems."
        </p>

        <div className="space-y-2">
          {["Strongly Agree", "Agree", "Neutral", "Disagree"].map((opt, i) => (
            <button
              key={opt}
              className={cn(
                "w-full py-3 rounded-xl text-xs font-medium border transition-colors",
                i === 0 ? "bg-primary text-primary-foreground border-primary" : "bg-transparent border-border hover:bg-muted"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportsScreen() {
  return (
    <div className="space-y-5 animate-fade-in">
      <h3 className="font-bold text-lg">Your Reports</h3>

      <div className="aspect-video bg-muted/50 rounded-xl relative overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block p-4 rounded-full bg-background shadow-sm mb-2">
            <div className="flex gap-1 items-end h-8">
              <div className="w-2 h-4 bg-primary rounded-t-sm" />
              <div className="w-2 h-6 bg-purple rounded-t-sm" />
              <div className="w-2 h-3 bg-blue-400 rounded-t-sm" />
            </div>
          </div>
          <p className="text-xs font-medium">Interest Profile</p>
        </div>
      </div>

      <div className="space-y-3">
        {[
          { name: "Holland Code", date: "Oct 24", score: "Artistic" },
          { name: "Aptitude", date: "Sep 12", score: "High Logic" },
        ].map(report => (
          <div key={report.name} className="flex items-center justify-between p-3 bg-card border border-border rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Download className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold">{report.name}</p>
                <p className="text-[10px] text-muted-foreground">{report.date}</p>
              </div>
            </div>
            <span className="text-[10px] font-medium px-2 py-1 bg-muted rounded-md">{report.score}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function PersonalScreen() {
  return (
    <div className="space-y-5 animate-fade-in">
      <h3 className="font-bold text-lg">My Growth</h3>

      <div className="bg-card border border-border p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle2 className="w-5 h-5 text-green-500" />
          <h4 className="font-bold text-sm">Action Plan</h4>
        </div>
        <div className="space-y-2">
          {[
            { text: "Read about Design careers", done: true },
            { text: "Practice mindfulness (5m)", done: false },
            { text: "Journal thoughts", done: false },
          ].map((task, i) => (
            <div key={i} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded-lg transition-colors">
              <div className={cn("w-4 h-4 rounded border flex items-center justify-center", task.done ? "bg-green-500 border-green-500" : "border-muted-foreground")}>
                {task.done && <CheckCircle2 className="w-3 h-3 text-white" />}
              </div>
              <span className={cn("text-xs", task.done && "line-through text-muted-foreground")}>{task.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
