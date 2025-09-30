import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const plan = {
  name: "onemonitor.in Enterprise",
  description: "Complete employee monitoring solution tailored to your business needs",
  features: [
    "Real-time screen monitoring",
    "Advanced time & attendance tracking",
    "Comprehensive website & app analytics",
    "Productivity scoring & insights",
    "Remote system access",
    "Custom reports & analytics dashboard",
    "Leave management system",
    "Idle time detection & alerts",
    "Activity monitoring & screenshots",
    "24/7 Priority support",
    "Unlimited employees",
    "API access & integrations",
    "Custom deployment options",
    "Dedicated account manager"
  ]
};

export const Pricing = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">
            Enterprise 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Solution</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get a customized quote tailored to your organization's size and requirements
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="relative overflow-hidden border-primary shadow-2xl bg-card">
            <div className="absolute top-0 left-0 right-0 bg-gradient-primary text-white text-center py-2 text-sm font-medium">
              Enterprise Plan
            </div>
            
            <CardHeader className="text-center space-y-4 pt-12">
              <CardTitle className="text-3xl font-bold">{plan.name}</CardTitle>
              <CardDescription className="text-lg">{plan.description}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <ul className="space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant="hero" 
                className="w-full"
                size="lg"
              >
                Get Custom Quote
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-muted-foreground">
            Contact us for a personalized demo and pricing • Flexible payment options available
          </p>
          <div className="flex justify-center gap-8 text-sm text-muted-foreground">
            <span>✓ GDPR Compliant</span>
            <span>✓ SOC 2 Certified</span>
            <span>✓ 99.9% Uptime SLA</span>
          </div>
        </div>
      </div>
    </section>
  );
};