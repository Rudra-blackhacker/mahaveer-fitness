import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Why } from "@/components/site/Why";
import { Programs } from "@/components/site/Programs";
import { Journey } from "@/components/site/Journey";
import { Success } from "@/components/site/Success";
import { Experience } from "@/components/site/Experience";
import { Membership } from "@/components/site/Membership";
import { Reviews } from "@/components/site/Reviews";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";

const title = "Mahaveer Fitness — Premium Gym in Narayanpur, Rajarhat";
const description =
  "Build strength and confidence at Mahaveer Fitness, Rajarhat. Certified trainers, modern equipment, custom plans and nutrition guidance. Book your free trial today.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background">
      <Nav />
      <main>
        <Hero />
        <Why />
        <Programs />
        <Journey />
        <Success />
        <Experience />
        <Membership />
        <Reviews />
        <Faq />
        <Contact />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
