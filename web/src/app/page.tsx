import { site } from "@/content/site";
import { BriefBuilder } from "@/components/home/BriefBuilder";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { LatestPosts } from "@/components/home/LatestPosts";
import { IndustriesMarquee } from "@/components/home/IndustriesMarquee";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { TechSpec } from "@/components/home/TechSpec";
import { Testimonial } from "@/components/home/Testimonial";
import { Reveal } from "@/components/ui/Reveal";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  email: site.contact.email,
  telephone: site.contact.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Enugu",
    addressRegion: "Enugu State",
    addressCountry: "NG",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <IndustriesMarquee />
      <Services />
      <SelectedWork />
      <Process />
      <TechSpec />
      <Testimonial />
      <section id="start" className="pb-[clamp(80px,10vw,140px)]">
        <Reveal className="container-site">
          <BriefBuilder />
        </Reveal>
      </section>
      <Faq />
      <LatestPosts />
    </>
  );
}
