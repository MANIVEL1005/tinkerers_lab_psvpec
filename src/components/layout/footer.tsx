import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

const socialLinks = [
  {
    icon: <Linkedin size={20} />,
    href: "https://www.linkedin.com/company/108120124/admin/dashboard/",
    name: "LinkedIn",
  },
  {
    icon: <Instagram size={20} />,
    href: "https://www.instagram.com/prince_tinkerers_lab/",
    name: "Instagram",
  },
  {
    icon: <Youtube size={20} />,
    href: "https://www.youtube.com/@prince_tr_lab",
    name: "YouTube",
  },
  {
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="currentColor"
      >
        <title>WhatsApp</title>
        <path d="M17.472 14.382c-.297-.149-.88-.436-1.017-.487-.137-.05-.274-.074-.412.074-.138.148-.523.63-.64.757-.118.127-.236.149-.412.05-.176-.1-.747-.274-1.424-.867-.527-.453-.88-1.017-1.017-1.192-.137-.176-.074-.274.05-.412.118-.118.274-.297.412-.412.118-.118.149-.236.236-.393.074-.176.05-.313-.025-.412-.074-.1-.412-1.017-.56-1.424-.138-.383-.274-.313-.412-.313h-.412c-.137 0-.354.05-.523.236-.176.176-.662.63-.662 1.514 0 .88.687 1.758.784 1.876.074.118 1.313 2.015 3.2 2.823.425.176.764.274 1.017.354.313.074.56.05.747-.025.21-.074.88-.354 1.017-.687.137-.333.137-.61.074-.687-.05-.074-.176-.118-.354-.21zM12.012 0C5.385 0 .025 5.36.025 11.987c0 2.09.544 4.062 1.545 5.745L0 24l6.42-1.57c1.65.955 3.575 1.47 5.592 1.47 6.627 0 12.012-5.36 12.012-11.987S18.64 0 12.012 0zm0 21.96c-1.83 0-3.575-.52-5.05-1.448l-.36-.213-3.75.92.935-3.65-.235-.375c-.99-1.57-1.52-3.415-1.52-5.31 0-5.495 4.46-9.954 9.955-9.954 5.495 0 9.955 4.46 9.955 9.954 0 5.495-4.46 9.954-9.955 9.954z" />
      </svg>
    ),
    href: "https://wa.me/7868991550",
    name: "WhatsApp",
  },
  {
    icon: <Mail size={20} />,
    href: "mailto:TL@PSVPEC.IN",
    name: "Gmail",
  },
];

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold">Tinkerers Hub</h3>
            <p className="text-muted-foreground">
              A student-run technology and innovation lab at PSVPEC, fostered by
              MBF.
            </p>
            <div className="flex items-center gap-4 text-sm font-medium mt-2">
                <span>PSVPEC</span>
                <div className="h-6 w-px bg-border" />
                <span>MBF</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="flex flex-col gap-3 text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1 flex-shrink-0" />
                <span>Address: Mambakkam - Medavakkam Main Rd, Ponmar, Chennai, Tamil Nadu 600127</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-primary" />
                <a href="mailto:prince@psvpec.in" className="hover:text-primary">
                  E-mail: prince@psvpec.in
                </a>
              </div>
               <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary" />
                <span>Office: 9047040413, 9677029234</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <Button
                  key={link.name}
                  asChild
                  variant="outline"
                  size="icon"
                >
                  <Link href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.icon}
                    <span className="sr-only">{link.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
          <p>
            &copy; {new Date().getFullYear()} PSVPEC Tinkerers Hub. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
