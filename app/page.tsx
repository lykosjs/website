"use client";

import React from "react";
import Welcome from "./components/welcome/Welcome";
import QuickStart from "./components/QuickStart";
import SimpleApi from "./components/SimpleApi";
import CommunityCTA from "./components/CommunityCTA";
import CreatorFramework from "./components/CreatorFramework";
import Footer from "./components/Footer";
import OrvexaShowcase from "./components/OrvexaShowcase";
import LykosEcosystem from "./components/LykosEcosystem";
import CommandSpotlight from "./components/Commandspotlight";
import OpenAPI from "./components/OpenAPI";
import FourInOne from "./components/FourInOne";

export default function Home() {
  return (
    <div>
      <Welcome />
      <QuickStart />
      <SimpleApi />
      <OrvexaShowcase />
      <LykosEcosystem />
      <OpenAPI />
      <FourInOne />
      <CreatorFramework />
      <CommandSpotlight />
      <CommunityCTA />
      <Footer />
    </div>
  );
}
