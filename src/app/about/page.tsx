import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Home,
  KeyRound,
  Mail,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Trees,
} from "lucide-react";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateSeoMetadata } from "@/lib/seo/metadata";
import { generateBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = generateSeoMetadata({
  title: "About Us",
  description:
    "Learn about LAKLAND REALITY (Pvt) Ltd — Sri Lanka's dedicated platform for commercially valuable lands, homes, rentals, and investment properties.",
  url: "/about",
});

export default function AboutPage() {
  const pillars = [
    {
      title: "Strategic Locations",
      description:
        "We curate commercially valuable lands and residential properties in high-growth corridors and sought-after districts across Sri Lanka.",
      icon: Compass,
    },
    {
      title: "Clear & Secure Land Ownership",
      description:
        "We emphasize transparent property details, clear deeds, and informed buyer due diligence for long-term peace of mind.",
      icon: FileCheck2,
    },
    {
      title: "Direct Advertiser Connections",
      description:
        "Connect directly with property owners and authorized agents via phone, WhatsApp, or our inquiry system without unnecessary friction.",
      icon: PhoneCall,
    },
    {
      title: "Safer Browsing & PDPA Compliance",
      description:
        "Guided by practical safety standards and personal data protection aligned with Sri Lanka's Personal Data Protection Act, No. 9 of 2022.",
      icon: ShieldCheck,
    },
  ];

  const categories = [
    {
      name: "Lands",
      href: "/lands",
      description:
        "Commercial, residential, agricultural, and beachfront lands across Sri Lanka.",
      icon: Trees,
    },
    {
      name: "Properties",
      href: "/properties",
      description:
        "Houses, villas, apartments, condos, and bungalows ready for living or investment.",
      icon: Home,
    },
    {
      name: "Rentals",
      href: "/rentals",
      description:
        "Flexible residential and commercial rental spaces in key towns and suburbs.",
      icon: KeyRound,
    },
    {
      name: "Commercial",
      href: "/commercial",
      description:
        "Shops, office spaces, and commercial buildings built for business growth.",
      icon: Building2,
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Discover",
      description:
        "Search and filter verified listings across Sri Lanka by category, district, city, and budget.",
      icon: Search,
    },
    {
      step: "02",
      title: "Connect",
      description:
        "Reach advertisers directly by phone, WhatsApp, or message to ask questions and request details.",
      icon: PhoneCall,
    },
    {
      step: "03",
      title: "Arrange & Invest",
      description:
        "Schedule a daylight viewing, verify ownership documents, and finalize your property deal with confidence.",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <JsonLd
        data={generateBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "About Us", url: "/about" },
        ])}
      />
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero Header */}
        <section className="relative overflow-hidden bg-brand-950 text-ivory-50 py-16 sm:py-24 border-b border-brand-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(216,182,76,0.16),transparent_55%)]" />
          <div className="page-container relative z-10">
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center text-sm font-medium text-gold-400 hover:text-gold-300 transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </div>

            <div className="max-w-3xl">
              <span className="mb-4 inline-flex items-center rounded-full border border-gold-500/30 bg-gold-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
                LAKLAND REALITY (Pvt) Ltd
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
                Commercially Valuable Lands &amp; Properties in{" "}
                <span className="text-gold-400">Sri Lanka</span>
              </h1>
              <p className="text-base sm:text-xl text-ivory-50/80 leading-relaxed mb-8">
                Invest Today. Build Tomorrow. LAKLAND REALITY connects property
                owners, buyers, and investors across all districts of Sri Lanka
                with strategic land and real estate opportunities.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/ads"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-brand-950 shadow-md transition-all hover:bg-gold-400 hover:-translate-y-0.5"
                >
                  Browse Properties
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-ivory-50/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-ivory-50 transition-all hover:bg-white/10"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-16 sm:py-20 bg-background">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  Who We Are
                </span>
                <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground">
                  Your Property. Your Future.
                </h2>
                <p className="text-base sm:text-lg text-foreground/80 leading-relaxed">
                  <strong>Lakland Realty Pvt Ltd</strong> is an online Sri Lankan
                  real estate platform headquartered in Panadura, Sri Lanka,
                  dedicated to helping buyers, families, businesses, and
                  investors discover high-potential properties nationwide.
                </p>
                <p className="text-base text-foreground/75 leading-relaxed">
                  Whether you are looking for commercially valuable roadside
                  land, clear-deed residential plots, modern homes and villas,
                  or commercial spaces and rentals, our platform brings
                  structured search, district-level discovery, and direct owner
                  contact together in one focused marketplace.
                </p>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-brand-900 border border-brand-800 p-6 sm:p-8 text-ivory-50 shadow-premium">
                <h3 className="font-heading text-xl font-bold text-white mb-5">
                  At a Glance
                </h3>
                <ul className="space-y-4 text-sm text-ivory-50/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-white">
                        Headquarters &amp; Coverage
                      </span>
                      <span>
                        Panadura, Sri Lanka, 12500 — Serving buyers and
                        investors across all districts of Sri Lanka.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-white">
                        Always Open Online
                      </span>
                      <span>
                        24/7 property discovery with direct contact channels to
                        property owners and our support team.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-semibold text-white">
                        Direct Support
                      </span>
                      <a
                        href="mailto:laklandreality@gmail.com"
                        className="text-gold-400 hover:underline"
                      >
                        laklandreality@gmail.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <section className="py-16 sm:py-20 bg-background-alt border-y border-border/60">
          <div className="page-container">
            <div className="max-w-2xl mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                Why Choose LAKLAND REALITY
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-foreground">
                Built for Clarity, Location Value &amp; Trust
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-premium"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-900 text-gold-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-foreground/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Property Categories */}
        <section className="py-16 sm:py-20 bg-background">
          <div className="page-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  What We List
                </span>
                <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-foreground">
                  Explore Property Categories
                </h2>
              </div>
              <Link
                href="/ads"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-600 transition-colors"
              >
                View all listings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    className="group rounded-2xl bg-brand-900 border border-brand-800 p-6 text-ivory-50 shadow-premium transition-all hover:-translate-y-1 hover:border-gold-500/50"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-gold-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-white group-hover:text-gold-400 transition-colors mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-ivory-50/75 leading-relaxed">
                      {cat.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* How It Works Summary */}
        <section className="py-16 sm:py-20 bg-brand-950 text-ivory-50 border-t border-brand-800">
          <div className="page-container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                Simple Process
              </span>
              <h2 className="mt-2 font-heading text-2xl sm:text-4xl font-bold text-white">
                How LAKLAND REALITY Works
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ivory-50/75">
                From discovering the right property to verifying deeds and
                closing safely, we keep the journey straightforward.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {steps.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl bg-brand-900/90 border border-brand-800 p-6 sm:p-8"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold tracking-widest text-gold-400">
                        STEP {item.step}
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ivory-50/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-brand-950 hover:bg-gold-400 transition-colors"
              >
                Read How It Works
              </Link>
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 rounded-xl border border-ivory-50/25 px-6 py-3 text-sm font-semibold text-ivory-50 hover:bg-white/10 transition-colors"
              >
                View Safety Tips
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
