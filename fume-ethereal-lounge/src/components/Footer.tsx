import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/abc.webp";

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Fume Lounge" className="h-8 w-auto md:h-9" />
            </div>
            <p className="text-neutral-300 text-sm font-light">
              Where Elements Collide
            </p>
            <p className="text-neutral-400 text-xs sm:text-sm mt-2 font-light">
              Experience the mystique and grandeur of the otherworld.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-neutral-100 mb-3 sm:mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/menu" className="text-neutral-400 hover:text-primary text-sm transition-colors py-1 inline-block">
                Lounge Menu (All)
              </Link>
              <Link to="/guest-list" className="text-neutral-400 hover:text-primary text-sm transition-colors py-1 inline-block">
                Guest List & Reservations
              </Link>
              <Link to="/door-policy" className="text-neutral-400 hover:text-primary text-sm transition-colors py-1 inline-block">
                Door Policy & Dress Code
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-semibold text-neutral-100 mb-3 sm:mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex flex-col gap-2.5">
              <a href="https://www.facebook.com/fumelounge/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-primary text-sm transition-colors py-1">
                <Facebook className="w-4 h-4 text-primary" />
                <span>Facebook</span>
              </a>
              <a href="https://www.instagram.com/fumelounge" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-primary text-sm transition-colors py-1">
                <Instagram className="w-4 h-4 text-primary" />
                <span>Instagram</span>
              </a>
              <a href="mailto:fumebarr@gmail.com" className="flex items-center gap-2.5 text-neutral-400 hover:text-primary text-sm transition-colors py-1">
                <Mail className="w-4 h-4 text-primary" />
                <span>fumebarr@gmail.com</span>
              </a>
              <a href="https://maps.app.goo.gl/R7RLXvE5tf1yEiyDA" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-neutral-400 hover:text-primary text-sm transition-colors py-1">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Directions</span>
              </a>
              <a href="tel:+14372653863" className="flex items-center gap-2.5 text-neutral-400 hover:text-primary text-sm transition-colors py-1">
                <Phone className="w-4 h-4 text-primary" />
                <span>(437) 265-3863</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Fume Bar & Lounge. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            #FeelTheFume
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
