import { ArrowRight, Brain, GraduationCap, Heart, Sparkles, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Heart,
    title: "Personal Counseling",
    description: "Navigate life's challenges with professional support for anxiety, relationships, and personal growth.",
    items: ["Anxiety Management", "Relationship Healing", "Emotional Wellness"],
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    borderColor: "hover:border-rose-500/20",
    cta: "Heal & Grow",
  },
  {
    icon: GraduationCap,
    title: "Career Guidance",
    description: "Expert guidance for students making critical stream and career choices using scientific tools.",
    items: ["Stream Selection", "Career Roadmap", "College Planning"],
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "hover:border-blue-500/20",
    cta: "Find Your Path",
  },
  {
    icon: Brain,
    title: "Psychometric Testing",
    description: "In-depth personality and aptitude assessments to discover your true strengths and potential.",
    items: ["Holland Codes", "IQ/EQ Assessment", "Detailed Reports"],
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "hover:border-purple-500/20",
    cta: "Discover Yourself",
  },
  {
    icon: Sparkles,
    title: "Performance Coaching",
    description: "Overcome exam anxiety and build confidence to perform at your peak when it matters most.",
    items: ["Exam Confidence", "Focus & Memory", "Stress Management"],
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "hover:border-amber-500/20",
    cta: "Boost Performance",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-muted/30 -skew-y-3 transform origin-top-left scale-[1.2]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 md:mb-20 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Our Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive psychological and career guidance services tailored to your unique journey.
            Backed by science, delivered with empathy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`
                group bg-card rounded-3xl p-6 md:p-8 
                border-2 border-transparent transition-all duration-300
                hover:shadow-elevated hover:bg-card/90
                flex flex-col
                ${service.borderColor}
              `}
              style={{
                animation: `fade-in 0.5s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
                transform: 'translateY(20px)'
              }}
            >
              <div
                className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-transform group-hover:scale-110 duration-300 ${service.bgColor}`}
              >
                <service.icon className={`w-7 h-7 ${service.color}`} />
              </div>

              <h3 className="font-serif text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                {service.description}
              </p>

              <div className="space-y-3 mb-8">
                {service.items.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                    <UserCheck className="w-4 h-4 text-primary" />
                    {item}
                  </div>
                ))}
              </div>

              <Button
                variant="ghost"
                className={`w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 rounded-xl ${service.color}`}
              >
                {service.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
