import { useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Phone, Sparkles, Calendar, Users, Mail, User, MessageSquare, ArrowUpRight, ShieldAlert, CheckCircle2 } from "lucide-react";
import { PublicTheme } from "@/components/ThemeSurface";
import SpotlightCard from "@/components/ui/SpotlightCard";
import EtherealSmokeCanvas from "@/components/ui/EtherealSmokeCanvas";
import ShimmerButton from "@/components/ui/ShimmerButton";
import ScrollScale from "@/components/ui/ScrollScale";

const GuestList = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    groupSize: "",
    date: "",
    specialRequests: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 1. Sanitize & Validate Full Name
    const sanitizedName = formData.name.trim().slice(0, 70);
    if (sanitizedName.length < 2) {
      toast({ title: "Invalid Name", description: "Please enter your full name (at least 2 characters).", variant: "destructive" });
      return;
    }

    // 2. Validate Email
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const sanitizedEmail = formData.email.trim().slice(0, 100);
    if (!emailRegex.test(sanitizedEmail)) {
      toast({ title: "Invalid Email", description: "Please enter a valid email address.", variant: "destructive" });
      return;
    }

    // 3. Validate Phone Number
    const sanitizedPhone = formData.phone.trim().slice(0, 25);
    const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{6,20}$/;
    if (!phoneRegex.test(sanitizedPhone)) {
      toast({ title: "Invalid Phone", description: "Please enter a valid contact phone number.", variant: "destructive" });
      return;
    }

    // 4. Validate Group Size (Min 3, Max 50)
    const size = parseInt(formData.groupSize, 10);
    if (isNaN(size) || size < 3 || size > 50) {
      toast({
        title: "Group Size Requirement",
        description: "Reservations are available for groups of 3 to 50 guests. Smaller groups are welcome on a walk-in basis.",
        variant: "destructive",
      });
      return;
    }

    // 5. Validate Date (Cannot be past date)
    if (!formData.date) {
      toast({ title: "Date Required", description: "Please select your preferred reservation date.", variant: "destructive" });
      return;
    }
    const selectedDate = new Date(formData.date + "T23:59:59");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      toast({ title: "Invalid Date", description: "Reservation date cannot be in the past.", variant: "destructive" });
      return;
    }

    // 6. Sanitize Special Requests
    const sanitizedRequests = formData.specialRequests.trim().slice(0, 500);

    setIsSubmitting(true);

    // Send via Web3Forms
    try {
      const formElement = e.currentTarget;
      const submission = new FormData(formElement);
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      if (!accessKey) {
        toast({
          title: "Configuration Error",
          description: "Missing access key. Please set VITE_WEB3FORMS_ACCESS_KEY in .env.",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }
      submission.set("access_key", accessKey);
      submission.set("name", sanitizedName);
      submission.set("email", sanitizedEmail);
      submission.set(
        "message",
        [
          "Fume Bar & Lounge — Guest List Request",
          `Name: ${sanitizedName}`,
          `Phone: ${sanitizedPhone}`,
          `Email: ${sanitizedEmail}`,
          `Date: ${formData.date}`,
          `Group size: ${size}`,
          sanitizedRequests ? `Special requests: ${sanitizedRequests}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      );
      submission.set("subject", `VIP Reservation Request: ${sanitizedName} (${size} Guests)`);
      submission.set("phone", sanitizedPhone);
      if (sanitizedRequests) submission.set("specialRequests", sanitizedRequests);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: submission,
      });
      const data = await response.json();

      if (data.success) {
        toast({
          title: "Reservation Requested",
          description: "You'll receive a call from the restaurant for confirmation.",
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          groupSize: "",
          date: "",
          specialRequests: "",
        });
        formElement.reset();
      } else {
        toast({
          title: "Submission Failed",
          description: "Please try again or connect with us directly via phone.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Network Error",
        description: "Unable to send your request. Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <PublicTheme className="min-h-screen bg-neutral-950 text-foreground selection:bg-primary/30 selection:text-primary relative overflow-hidden">
      <Navigation />

      {/* Background Floating Ember & Smoke Atmosphere */}
      <EtherealSmokeCanvas className="opacity-60" />

      {/* Subtle Ambient Radial Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[90vw] max-w-[700px] h-[350px] bg-amber-500/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-2/3 right-1/4 w-[80vw] max-w-[500px] h-[300px] bg-purple-600/10 blur-[140px] pointer-events-none rounded-full" />

      <main className="pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 px-4 sm:px-6 relative z-10">
        <div className="container mx-auto max-w-3xl">
          {/* =================================================================
              PAGE HEADER with Animated Glow Badges
          ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10 sm:mb-14"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md mb-4 sm:mb-5 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-primary">
                VIP Concierge Service
              </span>
              <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            </div>

            <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent mb-4 sm:mb-5 drop-shadow-[0_4px_30px_rgba(234,179,8,0.25)]">
              Guest List
            </h1>

            <p className="text-sm sm:text-lg text-neutral-300 max-w-xl mx-auto font-light leading-relaxed px-2">
              Request priority table seating for an extraordinary night of elevated mixology and supernatural ambience.
            </p>
          </motion.div>

          {/* =================================================================
              RESERVATION FORM (Wrapped in Interactive SpotlightCard)
          ================================================================= */}
          <ScrollScale scaleFrom={0.92} scaleTo={1} opacityFrom={0.4} yOffset={30}>
            <SpotlightCard
              className="p-5 sm:p-8 md:p-12 mb-10 border-white/10 shadow-2xl relative"
              spotlightColor="rgba(234, 179, 8, 0.16)"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-5 sm:pb-6 mb-6 sm:mb-8">
                <div>
                  <h2 className="font-playfair text-xl sm:text-3xl font-bold text-neutral-100 flex items-center gap-2">
                    Table Reservation
                  </h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1 font-light">
                    Groups of 3 or more guests • Bottle service & culinary dining
                  </p>
                </div>
                <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-amber-400/10 border border-amber-400/30 items-center justify-center text-primary shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                  <Calendar className="w-5 h-5" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Anti-spam honeypot (hidden from real users, traps automated bots) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                      <User className="w-3.5 h-3.5 text-primary" /> Full Name *
                    </Label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Alexander Sterling"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                      <Mail className="w-3.5 h-3.5 text-primary" /> Email Address *
                    </Label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alexander@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                      <Phone className="w-3.5 h-3.5 text-primary" /> Phone Number *
                    </Label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(437) 000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner"
                    />
                  </div>

                  {/* Group Size */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="groupSize" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                        <Users className="w-3.5 h-3.5 text-primary" /> Group Size *
                      </Label>
                      <span className="text-[11px] text-amber-300/80 font-mono">Min 3 Guests</span>
                    </div>
                    <input
                      id="groupSize"
                      name="groupSize"
                      type="number"
                      min="3"
                      max="30"
                      required
                      value={formData.groupSize}
                      onChange={handleChange}
                      placeholder="3 or more"
                      className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner"
                    />
                  </div>
                </div>

                {/* Preferred Date */}
                <div className="space-y-2">
                  <Label htmlFor="date" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> Preferred Date *
                  </Label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner"
                  />
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="specialRequests" className="text-xs uppercase tracking-wider text-neutral-300 flex items-center gap-1.5 font-medium">
                    <MessageSquare className="w-3.5 h-3.5 text-primary" /> Special Requests & Occasions
                  </Label>
                  <textarea
                    id="specialRequests"
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder="Birthday celebration, specific bottle requests, booth preferences..."
                    className="w-full px-4 py-3 rounded-xl bg-neutral-900/90 border border-white/10 text-neutral-100 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-amber-400/60 focus:ring-1 focus:ring-amber-400/60 transition-all shadow-inner resize-none"
                  />
                </div>

                {/* Submit Action Button with UIverse Shimmer Animation */}
                <div className="pt-4">
                  <ShimmerButton
                    variant="gold"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 text-base tracking-wider uppercase font-bold"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Submitting Request...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Request Reservation
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    )}
                  </ShimmerButton>
                </div>
              </form>
            </SpotlightCard>
          </ScrollScale>

          {/* =================================================================
              ALTERNATIVE CONTACT CARD (SpotlightCard + WhatsApp)
          ================================================================= */}
          <ScrollScale scaleFrom={0.92} scaleTo={1} opacityFrom={0.4} yOffset={30}>
            <SpotlightCard
              className="p-6 sm:p-8 mb-10 border-white/10 shadow-xl"
              spotlightColor="rgba(168, 85, 247, 0.16)"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold text-neutral-100 flex items-center gap-2.5">
                    <Phone className="w-5 h-5 text-primary" />
                    Immediate Inquiries & Concierge
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1 font-light max-w-md">
                    Need a same-day table or direct VIP assistance? Reach our lounge hosts via phone or WhatsApp.
                  </p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <a
                    href="tel:+14372653863"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-neutral-900 hover:bg-neutral-800 text-xs sm:text-sm font-semibold text-neutral-200 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                    <span>Call Host</span>
                  </a>
                  <a
                    href="https://wa.me/14372653863"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 sm:flex-initial"
                  >
                    <ShimmerButton variant="glass" className="w-full text-xs sm:text-sm py-3 px-5">
                      <span>WhatsApp Us</span>
                      <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                    </ShimmerButton>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </ScrollScale>

          {/* =================================================================
              IMPORTANT INFORMATION (Guidelines Card with Luxury Accents)
          ================================================================= */}
          <ScrollScale scaleFrom={0.94} scaleTo={1} opacityFrom={0.4} yOffset={30}>
            <SpotlightCard className="p-8 border-white/10 shadow-xl">
              <h3 className="font-playfair text-2xl font-bold text-center text-neutral-100 mb-8 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                VIP Reservation Guidelines
              </h3>
              <div className="grid sm:grid-cols-2 gap-5 text-sm text-neutral-300 font-light">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/40 border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-neutral-100 text-xs uppercase tracking-wider mb-1">
                      Minimum Party Size
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      We reserve booths for parties of 3-4+ guests. Smaller groups are welcomed as walk-ins.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/40 border border-white/5">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-neutral-100 text-xs uppercase tracking-wider mb-1">
                      Priority Access
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Guest list grants priority queue and VIP host greeting upon arrival.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/40 border border-white/5">
                  <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-neutral-100 text-xs uppercase tracking-wider mb-1">
                      House Admission
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Management reserves all rights to admission. Intoxicated behavior is strictly prohibited.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-neutral-900/40 border border-white/5">
                  <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-neutral-100 text-xs uppercase tracking-wider mb-1">
                      Golden Rule
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Dress to impress. Stylish, elegant nightlife attire is required for entry.
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </ScrollScale>

          <div className="text-center mt-12">
            <p className="text-2xl font-playfair text-primary font-bold tracking-wider">#FeelTheFume</p>
          </div>
        </div>
      </main>

      <Footer />
    </PublicTheme>
  );
};

export default GuestList;
