import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const plans = [
  {
    name: "Essential",
    price: "$9",
    period: "per employee/month",
    description: "Perfect for small teams getting started with employee monitoring",
    features: [
      "Screen monitoring (hourly captures)",
      "Basic time tracking",
      "Website usage tracking",
      "Idle time detection",
      "Basic productivity reports",
      "Email support",
      "Up to 10 employees"
    ],
    popular: false
  },
  {
    name: "Professional", 
    price: "$19",
    period: "per employee/month",
    description: "Advanced monitoring for growing businesses and teams",
    features: [
      "Real-time screen monitoring",
      "Advanced time & attendance",
      "Comprehensive website analytics",
      "Productivity scoring & insights",
      "Remote system access",
      "Custom reports & analytics",
      "Leave management system",
      "Priority support",
      "Unlimited employees",
      "API access"
    ],
    popular: true
  }
];

export const Pricing = () => {
  return (
    <section className="py-20 lg:py-32 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight lg:text-5xl">
            Simple, Transparent 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your team size and monitoring needs. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative overflow-hidden ${plan.popular ? 'border-primary shadow-xl scale-105' : 'border-border shadow-lg'} bg-card transition-all duration-300 hover:shadow-2xl`}>
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-primary text-white text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}
              
              <CardHeader className={`text-center space-y-4 ${plan.popular ? 'pt-12' : 'pt-8'}`}>
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <div className="space-y-2">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.popular ? "hero" : "outline"} 
                  className="w-full"
                  size="lg"
                >
                  Start {plan.name} Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-muted-foreground">
            All plans include 14-day free trial • No credit card required • Cancel anytime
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