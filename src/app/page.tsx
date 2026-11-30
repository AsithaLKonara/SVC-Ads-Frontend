import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import PopularCategories from "@/components/home/PopularCategories";
import FeaturedAds from "@/components/home/FeaturedAds";
import LatestAds from "@/components/home/LatestAds";
import LocationBrowser from "@/components/home/LocationBrowser";
import HowItWorks from "@/components/home/HowItWorks";
import TrustSafety from "@/components/home/TrustSafety";
import SellerBanner from "@/components/home/SellerBanner";
import Footer from "@/components/home/Footer";
import { API_URL } from "@/services/api";
import { Category, getCachedCategories } from "@/services/categoryService";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateOrganizationSchema, generateWebSiteSchema, generateRealEstateAgentSchema } from "@/lib/seo/structured-data";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  let categories: Category[] = [];
  
  try {
    categories = await getCachedCategories({ cache: 'no-store' });
  } catch (error) {
    console.error("Failed to fetch categories for Hero:", error);
  }

  return (
    <>
      <JsonLd data={generateOrganizationSchema()} />
      <JsonLd data={generateWebSiteSchema()} />
      <JsonLd data={generateRealEstateAgentSchema()} />
      <Navbar />
      <main className="flex-1">
        <Hero categories={categories} />
        <PopularCategories initialCategories={categories} />
        <FeaturedAds />
        <LatestAds />
        <LocationBrowser />
        <HowItWorks />
        <TrustSafety />
        <SellerBanner />
      </main>
      <Footer />
    </>
  );
}
