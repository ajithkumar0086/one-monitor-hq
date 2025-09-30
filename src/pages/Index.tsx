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
    document.title = "Employee Monitor Tool India | Live Screen Tracking & Employee Monitoring Software - onemonitor.in";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Best employee monitor tool in India. Live screen tracking, real-time employee monitoring, productivity tracking software for remote teams. Track employee activity, monitor screens live, analyze productivity with onemonitor.in - #1 employee monitoring solution.');
    }

    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "onemonitor.in - Employee Monitor Tool India",
      "url": "https://onemonitor.in",
      "description": "Best employee monitor tool in India. Live screen tracking, real-time employee monitoring, productivity tracking software with live employee tracking, screen monitoring, activity tracking, and comprehensive workforce management for remote and office teams.",
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Windows, macOS, Linux",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "ratingCount": "500"
      },
      "offers": {
        "@type": "Offer",
        "name": "Enterprise Solution",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      },
      "featureList": [
        "Live screen monitoring and tracking",
        "Real-time employee monitoring system",
        "Employee productivity tracking software",
        "Live employee screen view and capture",
        "Website and application usage monitoring",
        "Idle time detection and tracking",
        "Attendance management system",
        "Activity monitoring and screenshots",
        "Remote employee tracking",
        "Work from home monitoring",
        "Computer monitoring software",
        "Team productivity analytics",
        "Desktop monitoring tool",
        "Employee surveillance system",
        "Staff monitoring and tracking",
        "Live system monitoring",
        "Time and attendance tracking",
        "Workforce productivity management"
      ],
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Businesses in India, Remote teams, HR managers, Team leaders"
      }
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
