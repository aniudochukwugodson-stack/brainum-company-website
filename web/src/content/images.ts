// Photography and renders for the site, generated with Google Flow (Nano Banana).
// Static imports give Next.js the dimensions and a blurred placeholder for each image.
// PLACEHOLDER: case-study photos illustrate sample projects; swap for real project photography when available.

import type { StaticImageData } from "next/image";

import aboutStudio from "@/assets/images/pages/about-studio.jpg";
import careers from "@/assets/images/pages/careers.jpg";
import mobileMockup from "@/assets/images/pages/mobile-mockup.jpg";
import processWorkshop from "@/assets/images/pages/process-workshop.jpg";
import serviceCloud from "@/assets/images/pages/service-cloud.jpg";
import serviceDesign from "@/assets/images/pages/service-design.jpg";
import serviceSoftware from "@/assets/images/pages/service-software.jpg";

import fleetCover from "@/assets/images/work/fleet-cover.jpg";
import fleetDetail from "@/assets/images/work/fleet-detail.jpg";
import koraCover from "@/assets/images/work/kora-cover.jpg";
import koraDetail from "@/assets/images/work/kora-detail.jpg";
import ledgerCover from "@/assets/images/work/ledger-cover.jpg";
import ledgerDetail from "@/assets/images/work/ledger-detail.jpg";

import discoveryBanner from "@/assets/images/blog/discovery-banner.jpg";
import discoveryDetail from "@/assets/images/blog/discovery-detail.jpg";
import ndpaBanner from "@/assets/images/blog/ndpa-banner.jpg";
import ndpaDetail from "@/assets/images/blog/ndpa-detail.jpg";
import networkBanner from "@/assets/images/blog/network-banner.jpg";
import networkDetail from "@/assets/images/blog/network-detail.jpg";
import paymentsBanner from "@/assets/images/blog/payments-banner.jpg";
import paymentsDetail from "@/assets/images/blog/payments-detail.jpg";
import pricingBanner from "@/assets/images/blog/pricing-banner.jpg";
import pricingDetail from "@/assets/images/blog/pricing-detail.jpg";
import speedBanner from "@/assets/images/blog/speed-banner.jpg";
import speedDetail from "@/assets/images/blog/speed-detail.jpg";

export type Photo = { src: StaticImageData; alt: string };

export const pagePhotos = {
  about: {
    src: aboutStudio,
    alt: "A bright open-plan software studio with engineers and designers working at wooden desks",
  },
  careers: { src: careers, alt: "Two developers laughing while pair programming at a laptop" },
  process: {
    src: processWorkshop,
    alt: "A team mapping a user journey on a wall of blue and yellow sticky notes during a discovery workshop",
  },
} satisfies Record<string, Photo>;

export const servicePhotos = {
  software: {
    src: serviceSoftware,
    alt: "Two engineers discussing a system architecture diagram on a glass wall beside a monitor of code",
  },
  mobile: {
    src: mobileMockup,
    alt: "Three smartphones showing a clean mobile app interface with blue cards and lime buttons",
  },
  design: {
    src: serviceDesign,
    alt: "A designer sketching user flows beside wireframes, sticky notes, colour swatches and a tablet",
  },
  cloud: {
    src: serviceCloud,
    alt: "Isometric illustration of servers and databases connected by glowing blue data paths",
  },
} satisfies Record<string, Photo>;

export const workPhotos = {
  fleet: {
    cover: {
      src: fleetCover,
      alt: "A dispatcher with a tablet and a delivery rider loading parcels onto a motorbike at a logistics depot",
    },
    detail: {
      src: fleetDetail,
      alt: "Two dispatchers in a control room watching live route maps on large monitors",
    },
  },
  kora: {
    cover: {
      src: koraCover,
      alt: "A smiling patient booking a follow-up appointment on her phone in a bright clinic waiting area",
    },
    detail: { src: koraDetail, alt: "A hand holding a phone showing a simple appointment-booking screen" },
  },
  ledger: {
    cover: {
      src: ledgerCover,
      alt: "A fabric shop owner reviewing invoices on a laptop in front of shelves of ankara fabric",
    },
    detail: {
      src: ledgerDetail,
      alt: "A customer paying by bank transfer on his phone while the shop owner checks the confirmation",
    },
  },
} satisfies Record<string, { cover: Photo; detail: Photo }>;

export const blogPhotos: Record<string, { banner: Photo; detail: Photo }> = {
  "building-for-nigerian-network-conditions": {
    banner: {
      src: networkBanner,
      alt: "A commuter checking his phone on a busy street at dusk, with a telecom mast against the sky",
    },
    detail: {
      src: networkDetail,
      alt: "A passenger on a minibus holding a budget Android phone with an app still loading",
    },
  },
  "ndpa-gaid-2025-what-your-product-must-do": {
    banner: {
      src: ndpaBanner,
      alt: "A blue shield with a padlock surrounded by anonymised profile cards",
    },
    detail: {
      src: ndpaDetail,
      alt: "A data protection officer reviewing a compliance checklist at her desk",
    },
  },
  "accepting-payments-in-nigeria": {
    banner: {
      src: paymentsBanner,
      alt: "A market vendor holding out a card terminal while a customer pays with his phone",
    },
    detail: {
      src: paymentsDetail,
      alt: "A finance manager reconciling payments on a laptop dashboard with receipts and a calculator",
    },
  },
  "core-web-vitals-inp-speed-is-a-feature": {
    banner: {
      src: speedBanner,
      alt: "Blue and lime light trails sweeping around an abstract speedometer",
    },
    detail: {
      src: speedDetail,
      alt: "A row of budget Android phones on a stand being tested next to a laptop showing performance charts",
    },
  },
  "fixed-price-vs-time-and-materials": {
    banner: {
      src: pricingBanner,
      alt: "A founder and a project lead shaking hands over a printed project timeline",
    },
    detail: {
      src: pricingDetail,
      alt: "A balance scale weighing blue blocks against an hourglass",
    },
  },
  "what-happens-in-a-discovery-sprint": {
    banner: {
      src: discoveryBanner,
      alt: "A researcher taking notes while a user tests an app prototype on her phone in a café",
    },
    detail: {
      src: discoveryDetail,
      alt: "A hand adding a sticky note to a user journey map drawn on a whiteboard",
    },
  },
};
