import { ArrowRight, Star, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDecoration from "@/assets/hero-decoration.png";

export function Hero() {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-30 animate-pulse-soft" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 opacity-30 animate-pulse-soft" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left space-y-8 animate-fade-in max-w-2xl mx-auto lg:mx-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
              <Star className="w-4 h-4 fill-accent" />
              <span>Rated #1 Career Guidance in Nashik</span>
            </div>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground">
              Revealing Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple to-secondary animate-gradient-text">
                True Potential
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 text-balance">
              Expert Clinical Psychology & Career Guidance to help you navigate life's complexities.
              Transform confusion into clarity with science-backed assessments.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Button
                onClick={scrollToServices}
                className="btn-primary rounded-full px-8 py-6 text-lg group w-full sm:w-auto shadow-button hover:shadow-elevated transition-colors"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-8 py-6 text-lg w-full sm:w-auto hover:bg-muted/50 transition-colors"
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>2000+ Students Guided</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Clinical Expertise</span>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="flex-1 w-full max-w-[600px] lg:max-w-none relative animate-slide-in-right hidden md:block">
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-background to-transparent z-10" />
              <img
                src={heroDecoration}
                alt="Growth and Clarity"
                className="w-full h-full object-contain object-center drop-shadow-2xl hover:scale-[1.02] transition-transform duration-700"
              />

              {/* Floating Cards */}
              <div className="absolute -bottom-8 left-8 bg-card/80 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-elevated z-20 animate-bounce-slow hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Success Rate</p>
                    <p className="text-xs text-muted-foreground">98% Satisfied Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <ChevronDown className="w-6 h-6 text-muted-foreground/50" />
        </div>
      </div>
    </section>
  );
}
