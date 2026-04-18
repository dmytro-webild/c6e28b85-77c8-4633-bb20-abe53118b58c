"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="medium"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Metrics",
          id: "metrics",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="NexusAI"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Next-Gen AI for Modern Workflows"
      description="Unlock unprecedented productivity with our cutting-edge AI platform, designed for performance, scale, and seamless integration."
      buttons={[
        {
          text: "Explore Features",
          href: "#features",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-vector/futuristic-infographics-template-theme_23-2148447379.jpg?_wi=1",
          imageAlt: "ai technology dashboard",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-network-communications-background-with-low-poly-plexus-design_1048-15687.jpg?_wi=1",
          imageAlt: "neural network abstract",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-data-center-admin-doing-checkup-using-machine-learning-prolong-hardware-life-span_482257-136276.jpg?_wi=1",
          imageAlt: "data processing ai",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/technologic-blue-background_1017-3220.jpg?_wi=1",
          imageAlt: "ai cloud computing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-geometric-background-shapes-texture_1194-305456.jpg?_wi=1",
          imageAlt: "ai evolution fractal",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/business-leader-trader-searching-new-investment-solution_482257-116895.jpg",
          imageAlt: "futuristic ai screen",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Core Capabilities"
      description="Powerful features that transform how your team builds and scales products."
      accordionItems={[
        {
          id: "f1",
          title: "Real-time AI Analysis",
          content: "Instant insights powered by state-of-the-art machine learning models.",
        },
        {
          id: "f2",
          title: "Seamless API Integration",
          content: "Deploy in minutes with our robust, well-documented API framework.",
        },
        {
          id: "f3",
          title: "Predictive Scaling",
          content: "Automatically scale your resources based on predictive usage patterns.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/circuit-board-close-up-with-different-components_23-2149174370.jpg"
      mediaAnimation="slide-up"
      imageAlt="ai logic board"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "99.9%",
          title: "Uptime",
          items: [
            "Always available",
            "Enterprise SLA",
          ],
        },
        {
          id: "m2",
          value: "5x",
          title: "Speed Increase",
          items: [
            "Faster compute",
            "Optimized paths",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "AI Monitoring",
          items: [
            "Proactive security",
            "Continuous updates",
          ],
        },
      ]}
      title="Data That Speaks"
      description="Metrics that prove impact, not just hype."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Core",
          name: "Data Analysis",
          price: "$99",
          rating: 5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-studying-infographics-performance-metrics_482257-122632.jpg",
          imageAlt: "ai technology dashboard",
        },
        {
          id: "p2",
          brand: "Core",
          name: "Compute Cloud",
          price: "$199",
          rating: 5,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/round-particle-lines-futuristic-gradient-wallpaper_53876-97643.jpg",
          imageAlt: "neural network abstract",
        },
        {
          id: "p3",
          brand: "Core",
          name: "Security AI",
          price: "$299",
          rating: 5,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/integrated-microchip-circuit-board-server-central-computer-processor-with-neon-lights_90220-1202.jpg",
          imageAlt: "data processing ai",
        },
        {
          id: "p4",
          brand: "Core",
          name: "Neural Lab",
          price: "$399",
          rating: 5,
          reviewCount: "50",
          imageSrc: "http://img.b2bpic.net/free-photo/cloud-computing-electronic-chip-board-cloud-computer-is-system-transfer-data-information-upload-download-application-technology-transformation-concept_616485-59.jpg",
          imageAlt: "ai cloud computing",
        },
        {
          id: "p5",
          brand: "Core",
          name: "API Access",
          price: "$499",
          rating: 5,
          reviewCount: "300",
          imageSrc: "http://img.b2bpic.net/free-photo/circuit-board-chip-technology-concept_53876-124237.jpg",
          imageAlt: "ai evolution fractal",
        },
        {
          id: "p6",
          brand: "Core",
          name: "Full Bundle",
          price: "$999",
          rating: 5,
          reviewCount: "400",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241197.jpg",
          imageAlt: "futuristic ai screen",
        },
      ]}
      title="Enterprise Solutions"
      description="Choose the right tool for your specific business goals."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          tag: "Starter",
          price: "$49",
          period: "/mo",
          description: "For small teams and startups.",
          button: {
            text: "Get Started",
          },
          featuresTitle: "Includes:",
          features: [
            "1 API seat",
            "Basic Analysis",
            "Email Support",
          ],
        },
        {
          id: "pro",
          tag: "Professional",
          price: "$149",
          period: "/mo",
          description: "For scaling businesses.",
          button: {
            text: "Get Started",
          },
          featuresTitle: "Includes:",
          features: [
            "5 API seats",
            "Advanced Analysis",
            "Priority Support",
          ],
        },
        {
          id: "enterprise",
          tag: "Enterprise",
          price: "$499",
          period: "/mo",
          description: "For full scale performance.",
          button: {
            text: "Get Started",
          },
          featuresTitle: "Includes:",
          features: [
            "Unlimited seats",
            "Custom Models",
            "Dedicated Manager",
          ],
        },
      ]}
      title="Straightforward Pricing"
      description="Plans that scale as fast as your ambition."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Chen",
          date: "Jan 2024",
          title: "CTO",
          quote: "NexusAI changed how we process our data entirely.",
          tag: "Tech",
          avatarSrc: "http://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",
          avatarAlt: "professional headshot portrait",
          imageSrc: "http://img.b2bpic.net/free-vector/futuristic-infographics-template-theme_23-2148447379.jpg?_wi=2",
          imageAlt: "professional headshot portrait",
        },
        {
          id: "t2",
          name: "Mark Miller",
          date: "Feb 2024",
          title: "Founder",
          quote: "The API documentation is best-in-class.",
          tag: "SaaS",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-employee-happy-be-back-work_23-2148727616.jpg",
          avatarAlt: "young tech founder",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-network-communications-background-with-low-poly-plexus-design_1048-15687.jpg?_wi=2",
          imageAlt: "professional headshot portrait",
        },
        {
          id: "t3",
          name: "Elena Ross",
          date: "Mar 2024",
          title: "VP Engineering",
          quote: "Incredible performance, our scaling costs dropped significantly.",
          tag: "Data",
          avatarSrc: "http://img.b2bpic.net/free-photo/confident-beautiful-young-business-woman-standing-with-arms-folded-posing-co-working-coffee-shop-interior-looking-camera_74855-9743.jpg",
          avatarAlt: "female entrepreneur portrait",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-data-center-admin-doing-checkup-using-machine-learning-prolong-hardware-life-span_482257-136276.jpg?_wi=2",
          imageAlt: "professional headshot portrait",
        },
        {
          id: "t4",
          name: "David Wu",
          date: "Apr 2024",
          title: "Lead Dev",
          quote: "Reliability at its absolute finest.",
          tag: "AI",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-confident-young-woman-smiling_23-2148452672.jpg",
          avatarAlt: "creative director portrait",
          imageSrc: "http://img.b2bpic.net/free-photo/technologic-blue-background_1017-3220.jpg?_wi=2",
          imageAlt: "professional headshot portrait",
        },
        {
          id: "t5",
          name: "Jenny Kim",
          date: "May 2024",
          title: "Principal Architect",
          quote: "A must-have for any enterprise level stack.",
          tag: "Cloud",
          avatarSrc: "http://img.b2bpic.net/free-photo/businessman-guy-suit-male-use-mobile-phone_1157-41595.jpg",
          avatarAlt: "software architect portrait",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-geometric-background-shapes-texture_1194-305456.jpg?_wi=2",
          imageAlt: "professional headshot portrait",
        },
      ]}
      title="Trusted by Leaders"
      description="Stories from partners who scaled using our AI."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do I need technical skills?",
          content: "Our intuitive UI is built for both developers and non-technical stakeholders.",
        },
        {
          id: "q2",
          title: "Is integration difficult?",
          content: "We offer one-click integrations with all major cloud platforms.",
        },
        {
          id: "q3",
          title: "Is my data safe?",
          content: "We maintain top-tier enterprise compliance and encryption standards.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/doctor-from-future-concept_23-2151111118.jpg"
      title="Frequently Asked"
      description="Everything you need to know about getting started."
      faqsAnimation="blur-reveal"
      imageAlt="futuristic ai screen"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to transform your business with AI?"
      buttons={[
        {
          text: "Contact Sales",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="NexusAI"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
