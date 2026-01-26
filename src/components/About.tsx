import { Award, Brain, Heart, CheckCircle2, ArrowRight } from "lucide-react";
import counselorImage from "@/assets/counselor-atul.png";
import { Button } from "@/components/ui/button";

const credentials = [
  {
    icon: Award,
    title: "Certified Clinician",
    description: "Licensed professional with years of clinical experience.",
  },
  {
    icon: Brain,
    title: "Neuro-Science Based",
    description: "Using evidence-based techniques for lasting change.",
  },
  {
    icon: Heart,
    title: "Holistic Approach",
    description: "Integrating mental health with career and life goals.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/5 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column - Image */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-[2.5rem] rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-500" />
            <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
              <img
                src={counselorImage}
                alt="Atul - Clinical Psychologist"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Atul Bhalerao</h3>
                    <p className="text-muted-foreground text-sm">M.A. Clinical Psychology</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Why Choose <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Decode Minds?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe in a scientific yet empathetic approach to mental health and career planning.
                Our methods are rooted in clinical psychology and modern psychometrics to provide you
                with actionable insights.
              </p>
            </div>

            <div className="grid gap-6">
              {credentials.map((credential, index) => (
                <div
                  key={credential.title}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-white/50 dark:hover:bg-white/5 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <credential.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{credential.title}</h4>
                    <p className="text-muted-foreground text-sm">{credential.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button className="btn-primary rounded-full px-8 py-6 text-lg group">
                Meet Atul
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
