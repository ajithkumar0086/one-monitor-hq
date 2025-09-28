import { Monitor, Clock, Globe, BarChart3, Shield, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Monitor,
    title: "Screen Monitoring",
    description: "Real-time screen capture and monitoring of employee workstations with customizable intervals."
  },
  {
    icon: Globe,
    title: "Website Tracking",
    description: "Track and categorize all websites visited with detailed time spent analytics and productivity scoring."
  },
  {
    icon: Clock,
    title: "Time & Attendance",
    description: "Automatic idle time detection, work hours calculation, and comprehensive leave management system."
  },
  {
    icon: BarChart3,
    title: "Productivity Analytics",
    description: "Advanced productivity metrics with customizable reports and performance insights for teams."
  },
  {
    icon: Shield,
    title: "Remote Access Control",
    description: "Secure remote access to employee systems with permission-based controls and audit trails."
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Comprehensive team oversight with role-based access controls and collaborative features."
  }
];

export const Features = () => {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">
            Everything You Need for 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Employee Monitoring</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive monitoring features designed to boost productivity while maintaining employee privacy and trust.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="relative overflow-hidden border-0 bg-gradient-card shadow-lg hover:shadow-elevated transition-all duration-500 group transform-gpu hover:scale-105 hover:rotate-1 animate-slide-up"
              style={{animationDelay: `${index * 100}ms`}}
            >
              <CardHeader className="space-y-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary text-white shadow-glow group-hover:shadow-glow-accent group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 transform-gpu">
                  <feature.icon className="h-7 w-7" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
              
              {/* Enhanced 3D overlay effects */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 -z-10"></div>
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};