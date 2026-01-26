import { Instagram, Linkedin, Youtube, Mail } from "lucide-react";
import logo from "@/assets/decode-minds-logo.png";

const socialLinks = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:atul@decodeminds.com", label: "Email" },
];

const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Career Guidance", href: "#services" },
      { label: "Counseling", href: "#services" },
      { label: "Assessments", href: "#services" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Mobile App", href: "#app" },
      { label: "Blog", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Book Session", href: "#booking" },
      { label: "About Atul", href: "#about" },
      { label: "Get in Touch", href: "#about" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground py-16 md:py-24 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Decode Minds" className="w-14 h-14" />
              <div>
                <h3 className="font-serif text-2xl font-bold text-sidebar-foreground">Decode Minds</h3>
                <p className="text-sm text-muted-foreground">Revealing your true potential</p>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Expert clinical psychology and career guidance for students
              and individuals at every stage of life. Transform confusion into clarity.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-sidebar-accent hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-6">
              <h4 className="font-serif text-lg font-semibold">{group.title}</h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-sidebar-border pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Decode Minds. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
