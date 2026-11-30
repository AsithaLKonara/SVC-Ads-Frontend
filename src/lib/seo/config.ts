const getBaseUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (envUrl && envUrl.includes("lakland.lk")) {
    return envUrl.replace(/\/$/, "");
  }
  if (process.env.NODE_ENV === "production" && (!envUrl || envUrl.includes("railway.app"))) {
    return "https://lakland.lk";
  }
  return (envUrl || "http://localhost:3000").replace(/\/$/, "");
};

export const siteConfig = {
  name: "LAKLAND REALITY",
  url: getBaseUrl(),
  description: "Commercially Valuable Lands and Properties in Sri Lanka. Invest Today. Build Tomorrow.",
  locale: "en_LK",

  twitter: "@laklandreality",

  organization: {
    name: "LAKLAND REALITY",
    legalName: "LAKLAND REALITY (Pvt) Ltd",
    logo: "/logo.JPG" // Relative to public folder
  },

  social: [
    "https://facebook.com/laklandreality",
    "https://instagram.com/laklandreality"
  ],
  
  defaultImage: "/logo.JPG",
  
  googleSiteVerification: "kPvPD6hCeYIgWu7dba9Lf7-k7SwwQ_ihe72UMuuMnV0",
  
  keywords: [
    "Sri Lanka Lands",
    "Sri Lanka Properties",
    "Commercial Lands Sri Lanka",
    "Real Estate Sri Lanka",
    "Buy Land Sri Lanka"
  ]
};
