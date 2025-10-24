"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Trophy, Star, Quote, TrendingUp, Users, MessageCircle, DollarSign, Award } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="RPRT Sports"
          logoSrc="https://images.pexels.com/photos/1769735/pexels-photo-1769735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          button={{
            text: "Get Started",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Elevate Your Sports Career"
          description="Expert talent management and career development for athletes, coaches, and sports professionals. We unlock opportunities and maximize your potential in the sports industry."
          tag="Sports Talent Management"
          tagIcon={Trophy}
          buttons={[
            {
              text: "Start Your Journey",
              href: "contact"
            },
            {
              text: "Our Services",
              href: "feature"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/163487/baseball-player-pitcher-ball-163487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Professional sports stadium"
          imagePosition="right"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About RPRT Sports"
          description={[
            "We are a premier sports talent management company dedicated to advancing careers in professional sports. Our comprehensive approach combines industry expertise with personalized attention.",
            "From contract negotiations to brand development, we provide the strategic guidance and connections athletes need to reach their full potential and achieve lasting success."
          ]}
          buttons={[
            {
              text: "Learn More",
              href: "team"
            }
          ]}
          showBorder={true}
        />
      </div>

      <div id="feature" data-section="feature">
        <FeatureCardOne
          title="Our Services"
          description="Comprehensive talent management solutions designed to elevate your sports career"
          tag="What We Do"
          tagIcon={Star}
          features={[
            {
              title: "Talent Representation",
              description: "Professional representation for contract negotiations, endorsement deals, and career opportunities with top sports organizations.",
              imageSrc: "https://images.pexels.com/photos/16627317/pexels-photo-16627317.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sports agent meeting"
            },
            {
              title: "Career Development",
              description: "Strategic career planning, skills development, and mentorship programs to maximize your athletic potential and longevity.",
              imageSrc: "https://images.pexels.com/photos/4853275/pexels-photo-4853275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Athletic training"
            },
            {
              title: "Brand Partnerships",
              description: "Building valuable brand relationships and sponsorship opportunities that align with your values and career goals.",
              imageSrc: "https://images.pexels.com/photos/17110462/pexels-photo-17110462.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sponsorship signing"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardOne
          title="What Our Athletes Say"
          description="Hear from the talented athletes who trust RPRT Sports with their careers"
          tag="Success Stories"
          tagIcon={Quote}
          testimonials={[
            {
              id: "1",
              name: "Marcus Johnson",
              role: "Professional Basketball Player",
              company: "NBA",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/9632067/pexels-photo-9632067.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Marcus Johnson portrait"
            },
            {
              id: "2",
              name: "Sarah Williams",
              role: "Olympic Track Athlete",
              company: "Team USA",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6620546/pexels-photo-6620546.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Williams portrait"
            },
            {
              id: "3",
              name: "Diego Rodriguez",
              role: "Professional Soccer Player",
              company: "MLS",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/6345358/pexels-photo-6345358.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Diego Rodriguez portrait"
            },
            {
              id: "4",
              name: "Coach Thompson",
              role: "Head Coach",
              company: "College Athletics",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Coach Thompson portrait"
            },
            {
              id: "5",
              name: "Emma Chen",
              role: "Professional Tennis Player",
              company: "WTA",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/8462769/pexels-photo-8462769.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Emma Chen portrait"
            }
          ]}
        />
      </div>

      <div id="metric" data-section="metric">
        <MetricCardOne
          title="Our Track Record"
          description="Results that speak for our commitment to athlete success"
          tag="Impact"
          tagIcon={TrendingUp}
          metrics={[
            {
              id: "1",
              value: "200+",
              title: "Athletes Represented",
              description: "Professional athletes across multiple sports",
              icon: Users
            },
            {
              id: "2",
              value: "$50M+",
              title: "In Contracts Secured",
              description: "Total value of deals negotiated",
              icon: DollarSign
            },
            {
              id: "3",
              value: "95%",
              title: "Client Retention Rate",
              description: "Athletes who continue working with us",
              icon: Award
            }
          ]}
        />
      </div>

      <div id="team" data-section="team">
        <TeamCardOne
          title="Meet Our Team"
          description="Experienced professionals dedicated to your success"
          tag="Leadership"
          tagIcon={Users}
          members={[
            {
              id: "1",
              name: "Robert Parker",
              role: "Founder & CEO",
              imageSrc: "https://images.pexels.com/photos/6540741/pexels-photo-6540741.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Robert Parker portrait"
            },
            {
              id: "2",
              name: "Lisa Martinez",
              role: "Senior Sports Agent",
              imageSrc: "https://images.pexels.com/photos/2157168/pexels-photo-2157168.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Lisa Martinez portrait"
            },
            {
              id: "3",
              name: "Jennifer Taylor",
              role: "Talent Coordinator",
              imageSrc: "https://images.pexels.com/photos/7882928/pexels-photo-7882928.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Jennifer Taylor portrait"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Started"
          tagIcon={MessageCircle}
          title="Ready to Take Your Career to the Next Level?"
          description="Contact RPRT Sports today and discover how we can help you achieve your athletic and professional goals."
          inputPlaceholder="Enter your email address"
          buttonText="Contact Us"
          termsText="By clicking Contact Us you're confirming that you agree to discuss your sports career opportunities with our team."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Services",
              items: [
                {
                  label: "Talent Representation",
                  href: "feature"
                },
                {
                  label: "Career Development",
                  href: "feature"
                },
                {
                  label: "Brand Partnerships",
                  href: "feature"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Team",
                  href: "team"
                },
                {
                  label: "Success Stories",
                  href: "testimonial"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Get Started",
                  href: "contact"
                },
                {
                  label: "Schedule Consultation",
                  href: "contact"
                }
              ]
            }
          ]}
          logoSrc="https://images.pexels.com/photos/1769735/pexels-photo-1769735.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          copyrightText="© 2025 | RPRT Sports + Talent Management"
        />
      </div>
    </ThemeProvider>
  );
}