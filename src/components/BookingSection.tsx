import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Calendar, Clock, User } from "lucide-react";

export function BookingSection() {
  const [selectedProfile, setSelectedProfile] = useState<string | null>(null);

  const profiles = [
    { id: "student", label: "Student (8-12)", price: "₹1499" },
    { id: "college", label: "College Student", price: "₹1999" },
    { id: "professional", label: "Professional", price: "₹2499" },
  ];

  return (
    <section id="booking" className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Column - Content */}
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Ready to Design <br />
              <span className="text-white/80">Your Future?</span>
            </h2>

            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-xl">
              Don't let confusion hold you back. Book a personalized consultation session
              with Atul and get a clear roadmap for your career and life.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {[
                { icon: Clock, title: "90 Min Session", desc: "Detailed 1-on-1 discussion" },
                { icon: Check, title: "Action Plan", desc: "Clear steps forward" },
                { icon: User, title: "Personalized", desc: "Tailored to your profile" },
                { icon: Calendar, title: "Flexible Time", desc: "Weekends available" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 backdrop-blur-sm">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-sm text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="bg-white text-gray-900 rounded-[2.5rem] p-8 md:p-10 shadow-2xl animate-slide-in-right">
            <h3 className="font-serif text-2xl font-bold mb-6 text-center">Select Your Profile</h3>

            <div className="space-y-4 mb-8">
              {profiles.map((profile) => (
                <button
                  key={profile.id}
                  onClick={() => setSelectedProfile(profile.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${selectedProfile === profile.id
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-gray-100 hover:border-primary/50 hover:bg-gray-50"
                    }`}
                >
                  <span className="font-medium text-lg">{profile.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-bold font-serif text-xl text-primary">{profile.price}</span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedProfile === profile.id ? "border-primary" : "border-gray-300"
                      }`}>
                      {selectedProfile === profile.id && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <Button size="lg" className="w-full rounded-full py-7 text-lg text-white shadow-button hover:shadow-elevated transition-all">
              Proceed to Schedule
            </Button>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Secure payment via Razorpay. 100% Refundable if cancelled 24h prior.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
