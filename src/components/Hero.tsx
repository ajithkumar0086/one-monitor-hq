import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dashboard.jpg";
import { FloatingElement3D, GlowingOrb, ParallaxContainer } from "./3DElements";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 lg:py-32">
      {/* Animated background elements */}
      <ParallaxContainer speed={0.3} className="absolute inset-0 pointer-events-none">
        <GlowingOrb size="lg" className="absolute top-20 left-10 opacity-30" animate />
        <GlowingOrb size="md" color="accent" className="absolute top-40 right-20 opacity-20" animate />
        <GlowingOrb size="sm" color="white" className="absolute bottom-20 left-1/4 opacity-40" animate />
      </ParallaxContainer>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <FloatingElement3D intensity="low" className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
                Complete Employee 
                <span className="bg-gradient-primary bg-clip-text text-transparent"> Monitoring</span> 
                <br />Solution
              </h1>
              <p className="text-xl text-muted-foreground lg:text-2xl">
                Monitor screens, track productivity, analyze web usage, and calculate work hours with onemonitor.in - the comprehensive employee monitoring tool for India.
              </p>
            </div>
            
            <div className="flex flex-col gap-4 sm:flex-row animate-slide-up">
              <Button variant="premium" size="lg" className="group overflow-hidden relative">
                <span className="relative z-10">Start Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-accent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </Button>
              <Button variant="glass" size="lg" className="hover:backdrop-blur-lg">
                View Demo
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Companies Trust Us</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </FloatingElement3D>

          {/* Right Content - Hero Image with 3D Effects */}
          <FloatingElement3D intensity="medium" className="relative animate-scale-in">
            <div className="relative overflow-hidden rounded-2xl shadow-elevated hover:shadow-glow transition-all duration-700 transform-gpu hover:scale-105 hover:rotate-y-12">
              <img 
                src={heroImage} 
                alt="onemonitor.in Dashboard - Employee monitoring interface showing productivity analytics and screen monitoring" 
                className="h-auto w-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Enhanced Floating elements with 3D */}
            <div className="absolute -top-4 -right-4 rounded-full bg-gradient-primary p-4 shadow-glow animate-float">
              <div className="h-8 w-8 rounded-full bg-white/20 animate-glow"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-xl bg-card/80 backdrop-blur-md p-4 shadow-elevated border border-white/20 animate-tilt">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-primary animate-pulse"></div>
                <span className="text-sm font-medium">Live Monitoring</span>
              </div>
            </div>
            
            {/* Additional 3D floating elements */}
            <GlowingOrb size="lg" className="absolute top-1/2 -left-8 opacity-20 animate-rotate-3d" animate />
            <GlowingOrb size="md" color="accent" className="absolute bottom-1/4 -right-8 opacity-30" animate />
          </FloatingElement3D>
        </div>
      </div>
    </section>
  );
};