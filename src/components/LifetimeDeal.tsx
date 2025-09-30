import { Check, Clock, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FloatingElement3D } from "./3DElements";
import monitoringDashboard from "@/assets/monitoring-dashboard.jpg";
import monitoringReports from "@/assets/monitoring-reports.jpg";
import monitoringChat from "@/assets/monitoring-chat.jpg";

export const LifetimeDeal = () => {
  const savingsCalculation = {
    monthly: 19 * 12, // $228 per year
    yearly: 19 * 12 * 5, // $1140 over 5 years
    lifetime: 199 // One-time payment
  };

  const features = [
    "Complete monitoring suite forever",
    "All future updates included",
    "Unlimited employees",
    "Advanced analytics & reports", 
    "Real-time screen monitoring",
    "Remote system access",
    "Priority lifetime support",
    "No recurring fees ever"
  ];

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-primary text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse">
            <Clock className="h-4 w-4" />
            Limited Time Offer
          </div>
          <h2 className="text-4xl font-bold tracking-tight lg:text-6xl">
            Stop Paying Monthly.
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Get Lifetime Access
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Why pay $19/month forever when you can get complete access to onemonitor.in for life? 
            Save thousands and monitor your team without worrying about subscription costs.
          </p>
        </div>

        {/* Savings Comparison */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="text-center border-destructive/20 bg-destructive/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-destructive">Monthly Plan</CardTitle>
              <div className="text-3xl font-bold text-destructive">
                ${savingsCalculation.monthly}/year
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Keep paying forever...
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-orange-500/20 bg-orange-500/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-orange-600">5 Years Cost</CardTitle>
              <div className="text-3xl font-bold text-orange-600">
                ${savingsCalculation.yearly}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Thousands wasted on subscriptions
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-primary shadow-glow scale-105 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 bg-gradient-primary text-white text-center py-2 text-sm font-medium">
              🎉 Best Value
            </div>
            <CardHeader className="pb-4 pt-12">
              <CardTitle className="text-primary">Lifetime Deal</CardTitle>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-primary">
                  $199
                </div>
                <div className="text-sm text-green-600 font-medium">
                  Save ${savingsCalculation.yearly - savingsCalculation.lifetime}+ over 5 years!
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Pay once, use forever
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features Grid with Images */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold mb-8">
              Everything You Need, 
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Forever</span>
            </h3>
            <div className="grid gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <FloatingElement3D intensity="low" className="relative">
              <img 
                src={monitoringDashboard} 
                alt="onemonitor.in dashboard with real-time analytics and monitoring data"
                className="rounded-xl shadow-elevated hover:shadow-glow transition-all duration-500"
              />
            </FloatingElement3D>
          </div>
        </div>

        {/* Feature Showcase */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <FloatingElement3D intensity="medium">
            <Card className="overflow-hidden shadow-lg hover:shadow-elevated transition-all duration-500">
              <img 
                src={monitoringReports} 
                alt="Detailed monitoring reports and analytics interface"
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Advanced Reports
                </CardTitle>
                <CardDescription>
                  Get detailed productivity insights, time tracking analytics, and comprehensive team performance reports.
                </CardDescription>
              </CardHeader>
            </Card>
          </FloatingElement3D>

          <FloatingElement3D intensity="medium" delay={200}>
            <Card className="overflow-hidden shadow-lg hover:shadow-elevated transition-all duration-500">
              <img 
                src={monitoringChat} 
                alt="Real-time communication and monitoring chat interface"
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Real-time Communication
                </CardTitle>
                <CardDescription>
                  Instant notifications, team chat, and real-time alerts to keep your team connected and productive.
                </CardDescription>
              </CardHeader>
            </Card>
          </FloatingElement3D>
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-8">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-card border-primary/20 shadow-glow">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Ready to Save Thousands?</h3>
                <p className="text-muted-foreground">
                  Join 500+ companies who chose the smart way to monitor their teams
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="premium" size="lg" className="text-lg px-8">
                  Get Lifetime Access Now - $199
                </Button>
                <Button variant="ghost" size="lg">
                  View Demo First
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-2">
                <p>✓ 30-day money-back guarantee</p>
                <p>✓ Instant access after payment</p>
                <p>✓ Free migration support</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};