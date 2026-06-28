import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/lustra/Nav";
import { Hero } from "@/components/lustra/Hero";
import { Services } from "@/components/lustra/Services";
import { About } from "@/components/lustra/About";
import { Pricing } from "@/components/lustra/Pricing";
import { Gallery } from "@/components/lustra/Gallery";
import { Testimonials } from "@/components/lustra/Testimonials";
import { Booking } from "@/components/lustra/Booking";
import { LocationContact } from "@/components/lustra/LocationContact";
import { Footer } from "@/components/lustra/Footer";
import { FloatingCTA } from "@/components/lustra/FloatingCTA";

const TITLE = "Lustra Salon — Luxury Hair, Skin & Bridal Studio in Chennai";
const DESC =
  "Lustra Salon, Velachery — premium hair styling, colour, skin care, grooming, spa and bridal makeup. Trusted by 10,000+ clients in Chennai. Book on WhatsApp.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: "Lustra Salon",
  image: "/__lustra-og.jpg",
  url: "/",
  telephone: "+91-99622-89694",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Phoenix Market City Road, Velachery",
    addressLocality: "Chennai",
    postalCode: "600042",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1200",
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Gallery />
      <Testimonials />
      <Booking />
      <LocationContact />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
