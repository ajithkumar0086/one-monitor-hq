import { useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { LifetimeDeal } from "@/components/LifetimeDeal";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // SEO metadata
    document.title = "One Monitor - Live Employee Screen Monitoring & Productivity Tracking Software | onemonitor.in";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Advanced employee monitoring tool with live screen tracking, real-time productivity monitoring, website usage analytics, idle time tracking, and attendance management. Perfect for remote teams and office productivity monitoring.');
    }

    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "One Monitor",
      "url": "https://onemonitor.in",
      "description": "Live employee screen monitoring and productivity tracking software with real-time monitoring, website usage analytics, idle time tracking, and attendance management",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Windows, macOS, Linux",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "500"
      },
      "offers": [
        {
          "@type": "Offer",
          "name": "Essential Plan",
          "price": "9",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "9",
            "priceCurrency": "USD",
            "billingDuration": "P1M"
          }
        },
        {
          "@type": "Offer", 
          "name": "Professional Plan",
          "price": "19",
          "priceCurrency": "USD",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "19",
            "priceCurrency": "USD",
            "billingDuration": "P1M"
          }
        }
      ],
      "featureList": [
        "Live screen monitoring",
        "Real-time employee monitoring",
        "Productivity tracking and analytics",
        "Website usage monitoring",
        "Idle time tracking",
        "Attendance management",
        "Activity monitoring",
        "Screenshot capture"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section id="features">
          <Features />
        </section>
        <LifetimeDeal />
        <section id="pricing">
          <Pricing />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
