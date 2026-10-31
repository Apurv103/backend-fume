import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "react-router-dom";
import { Sparkles, Wine, UtensilsCrossed, ChevronDown, ArrowUpRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { PublicTheme } from "@/components/ThemeSurface";
import SpotlightCard from "@/components/ui/SpotlightCard";
import EtherealSmokeCanvas from "@/components/ui/EtherealSmokeCanvas";
import ShimmerButton from "@/components/ui/ShimmerButton";
import ScrollScale from "@/components/ui/ScrollScale";
import ParallaxShowcaseCard from "@/components/ui/ParallaxShowcaseCard";

import heroImage from "@/assets/hero-lounge.jpg";
import cocktailsImage from "@/assets/cocktails.jpg";
import foodImage from "@/assets/food-gallery.webp";

const Home = () => {
  const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking for Hero Section
  const { scrollY } = useScroll();
  const heroImageY = useTransform(scrollY, [0, 800], [0, 220]);
  const heroImageScale = useTransform(scrollY, [0, 800], [1.02, 1.18]);
  const heroContentY = useTransform(scrollY, [0, 600], [0, 90]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.15]);

  return (
    <PublicTheme className="min-h-screen bg-neutral-950 text-foreground selection:bg-primary/30 selection:text-primary md:snap-y md:snap-proximity scroll-smooth overflow-x-hidden w-full max-w-full">
      <Navigation />

      {/* =========================================================================
          1. HERO SECTION (Parallax Background & Smoke Field)
      ========================================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] py-24 sm:py-28 flex items-center justify-center overflow-hidden md:snap-start"
      >
        {/* Parallax Background Lounge Image with Scroll-Linked Zoom */}
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0 z-0 origin-center will-change-transform"
        >
          <img
            src={heroImage}
            alt="Fume Lounge Interior"
            className="w-full h-full object-cover object-center brightness-[0.62] contrast-[1.1]"
          />
          {/* Multi-layered cinematic gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-black/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.12)_0%,rgba(0,0,0,0.85)_85%)]" />
        </motion.div>

        {/* Floating Ambient Smoke & Embers */}
        <EtherealSmokeCanvas className="z-10 opacity-75" />

        {/* Foreground Content with Parallax & Smooth Staggered Motion */}
        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Top Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md mb-5 shadow-[0_0_20px_rgba(234,179,8,0.2)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-primary">
              Where Elements Collide
            </span>
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
          </motion.div>

          {/* Main Title with Shimmer Glow */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-playfair text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight mb-3 sm:mb-4"
          >
            <span className="bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_4px_35px_rgba(234,179,8,0.35)]">
              FUME
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-base sm:text-2xl font-light tracking-[0.16em] uppercase text-amber-200/90 mb-4 sm:mb-6 drop-shadow-md"
          >
            Ethereal Lounge & Bar
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-xs sm:text-base md:text-lg text-neutral-300/90 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed font-light px-2"
          >
            Step into the mystique and grandeur of the otherworld. An alchemy of elevated mixology, artisanal culinary craft, and transcendent ambiance.
          </motion.p>

          {/* Interactive UIverse Shimmer Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3.5 sm:gap-6 justify-center w-full max-w-xs sm:max-w-md"
          >
            <Link to="/guest-list" className="w-full sm:w-auto">
              <ShimmerButton variant="gold" className="w-full sm:w-auto text-sm py-3 px-6">
                Join Guest List
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </ShimmerButton>
            </Link>

            <ShimmerButton
              variant="glass"
              className="w-full sm:w-auto text-sm py-3 px-6"
              onClick={() => setIsMenuDialogOpen(true)}
            >
              Explore Menus
            </ShimmerButton>
          </motion.div>
        </motion.div>

        {/* Floating Scroll Cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 z-20 flex flex-col items-center gap-1 text-neutral-400 text-xs tracking-[0.2em] uppercase opacity-70 pointer-events-none"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 text-primary" />
        </motion.div>

        {/* Menu Selection Dialog */}
        <Dialog open={isMenuDialogOpen} onOpenChange={setIsMenuDialogOpen}>
          <DialogContent className="w-[92vw] max-w-md max-h-[85vh] overflow-y-auto bg-neutral-950/95 border-amber-500/20 backdrop-blur-2xl text-foreground p-5 sm:p-6">
            <DialogHeader>
              <DialogTitle className="font-playfair text-2xl md:text-3xl bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Choose Your Experience
              </DialogTitle>
              <DialogDescription className="text-neutral-400">
                Select a menu to explore our handcrafted offerings
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3.5 py-4">
              <Link to="/drinks-menu" onClick={() => setIsMenuDialogOpen(false)}>
                <SpotlightCard className="p-4 hover:border-amber-400/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                      <Wine className="w-6 h-6 text-black" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-playfair text-lg font-bold text-neutral-100 flex items-center justify-between">
                        Drinks Menu
                        <ArrowUpRight className="w-4 h-4 text-amber-400" />
                      </h3>
                      <p className="text-xs text-neutral-400">Artisan Cocktails, Bottles & Fine Spirits</p>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>

              <Link to="/food-menu" onClick={() => setIsMenuDialogOpen(false)}>
                <SpotlightCard className="p-4 hover:border-purple-400/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/20">
                      <UtensilsCrossed className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-playfair text-lg font-bold text-neutral-100 flex items-center justify-between">
                        Food Menu
                        <ArrowUpRight className="w-4 h-4 text-purple-400" />
                      </h3>
                      <p className="text-xs text-neutral-400">Shareables, Elevated Mains & Decadent Bites</p>
                    </div>
                  </div>
                </SpotlightCard>
              </Link>
            </div>
          </DialogContent>
        </Dialog>
      </section>

      {/* =========================================================================
          2. CREATING A STORY (Scroll-Linked Scaling & Entrance)
      ========================================================================= */}
      <section className="relative py-16 sm:py-24 md:py-32 px-4 overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900/60 to-neutral-950 md:snap-start">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[650px] h-[350px] bg-purple-600/10 blur-[140px] pointer-events-none rounded-full" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollScale scaleFrom={0.92} scaleTo={1} opacityFrom={0.3} yOffset={40}>
            <div className="text-center mb-10 sm:mb-16">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3 block">
                The Legend
              </span>
              <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Creating A Story
              </h2>
              <div className="w-20 sm:w-24 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
            </div>

            <div className="space-y-6 sm:space-y-8 text-neutral-300 text-base sm:text-lg md:text-xl leading-relaxed text-center font-light px-1">
              <p>
                Fume Lounge embodies the mystique and grandeur of the{" "}
                <span className="text-amber-200 font-normal">"other world"</span>. The fusion of our realm
                with the supernatural is set to elevate every sense — an experience curated only for the
                extraordinary.
              </p>
              <div className="py-2 sm:py-4">
                <span className="inline-block text-xl sm:text-3xl text-primary font-playfair italic drop-shadow-md">
                  “Whenever the earth and the otherworld meet, there is always an explosion.”
                </span>
              </div>
              <p>
                The result is an amalgam of elevated culinary fusion, eccentric mixology, and an atmosphere
                set to transport you beyond the everyday. Angel or devil, prepare to discover what side of you
                Fume awakens.
              </p>
            </div>
          </ScrollScale>
        </div>
      </section>

      {/* =========================================================================
          3. MAKING YOU INDULGE (Scroll-Linked Scaling 3D Spotlight Cards)
      ========================================================================= */}
      <section className="py-16 sm:py-24 md:py-32 px-4 relative md:snap-start overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <ScrollScale scaleFrom={0.94} scaleTo={1} opacityFrom={0.4} yOffset={40}>
            <div className="text-center mb-12 sm:mb-20">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3 block">
                Curated Luxury
              </span>
              <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Making You Indulge
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <SpotlightCard className="h-full flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                      <Wine className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-primary/70">01 / BEV</span>
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 text-neutral-100">
                    Premium Cocktails
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
                    Signature cocktails crafted by master mixologists. From classic bottle service to
                    supernatural smoked concoctions.
                  </p>
                </div>
                <button
                  onClick={() => setIsMenuDialogOpen(true)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-amber-300 transition-colors pt-4 border-t border-white/5"
                >
                  View Cocktails <ArrowUpRight className="w-4 h-4" />
                </button>
              </SpotlightCard>

              <SpotlightCard className="h-full flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center shadow-lg shadow-purple-500/25">
                      <UtensilsCrossed className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-purple-400/80">02 / CUISINE</span>
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 text-neutral-100">
                    Artisanal Kitchen
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
                    From lemon-garlic satay calamari and gourmet tacos to arrabiata pasta and flash-fried wings, experience elevated dining.
                  </p>
                </div>
                <Link
                  to="/food-menu"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-amber-300 transition-colors pt-4 border-t border-white/5"
                >
                  Explore Food Menu <ArrowUpRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>

              <SpotlightCard className="h-full flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between mb-6 sm:mb-8">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/25">
                      <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-black" />
                    </div>
                    <span className="text-xs font-mono tracking-widest text-primary/70">03 / VIBE</span>
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-3 text-neutral-100">
                    Unparalleled Ambiance
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-light">
                    Immerse yourself in state-of-the-art ambient lighting, bespoke audio systems, and
                    opulent VIP booth seating.
                  </p>
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-amber-300 transition-colors pt-4 border-t border-white/5"
                >
                  Experience Fume <ArrowUpRight className="w-4 h-4" />
                </Link>
              </SpotlightCard>
            </div>
          </ScrollScale>
        </div>
      </section>

      {/* =========================================================================
          4. INSIDE UNPARALLELED AMBIANCE (Scroll-Linked Scaling & Parallax Cards)
      ========================================================================= */}
      <section className="py-16 sm:py-24 md:py-32 px-4 bg-gradient-to-b from-neutral-950 via-neutral-900/40 to-neutral-950 relative overflow-hidden md:snap-start">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 sm:mb-20">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary mb-3 block">
              Visual Atmosphere
            </span>
            <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent">
              Inside Unparalleled Ambiance
            </h2>
            <p className="text-neutral-400 text-xs sm:text-base mt-3 sm:mt-4 max-w-xl mx-auto font-light px-2">
              Curated lighting, artisanal beverages, and elevated cuisine in an ethereal lounge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Cocktail Showcase Card with Scroll-Linked Scale & Parallax Zoom */}
            <ParallaxShowcaseCard
              imageSrc={cocktailsImage}
              imageAlt="Craft Cocktails & Bottle Service"
              badgeText="Signature Mixology"
              badgeIcon={<Wine className="w-3.5 h-3.5" />}
              badgeColor="amber"
              title="Artisan Mixology"
              description="Infused spirits, theatrical presentation, and premium champagne bottle service for VIP tables."
              ctaText="Explore Drinks Menu"
              ctaLink="/drinks-menu"
            />

            {/* Food Showcase Card with Scroll-Linked Scale & Parallax Zoom */}
            <ParallaxShowcaseCard
              imageSrc={foodImage}
              imageAlt="Artisanal Kitchen & Gourmet Dining"
              badgeText="Curated Kitchen"
              badgeIcon={<UtensilsCrossed className="w-3.5 h-3.5" />}
              badgeColor="purple"
              title="Artisanal Culinary Craft"
              description="Hand-crafted shareables, signature platters, rich pastas, and decadent desserts made to elevate your night."
              ctaText="Explore Food Menu"
              ctaLink="/food-menu"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CTA VIP INVITATION (Scroll-Linked Full Screen Finale)
      ========================================================================= */}
      <section className="relative py-20 sm:py-28 md:py-36 px-4 overflow-hidden bg-neutral-950 md:snap-start">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,179,8,0.18)_0%,transparent_70%)] pointer-events-none" />
        <div className="container mx-auto text-center max-w-3xl relative z-10">
          <ScrollScale scaleFrom={0.84} scaleTo={1} opacityFrom={0.3} yOffset={50}>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary mb-4 block">
              Step Beyond The Ordinary
            </span>
            <h2 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(234,179,8,0.3)]">
              #FeelTheFume
            </h2>
            <p className="text-base sm:text-lg text-neutral-300 mb-10 max-w-xl mx-auto font-light leading-relaxed">
              Ready to witness what awaits in the otherworld? Request your spot on the guest list for priority
              VIP lounge access.
            </p>
            <Link to="/guest-list">
              <ShimmerButton variant="gold" className="text-base px-10 py-4">
                Reserve Your Spot
                <ArrowUpRight className="w-5 h-5 ml-1" />
              </ShimmerButton>
            </Link>
          </ScrollScale>
        </div>
      </section>

      <Footer />
    </PublicTheme>
  );
};

export default Home;
