import React from "react";
import Preloader from "../components/Preloader";
import Navbar from "../components/Navbar";
import Opening from "../components/Opening";
import Journey from "../components/Journey";
import Stats from "../components/Stats";
import Campus from "../components/Campus";
import Squad from "../components/Squad";
import Partner from "../components/Partner";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Motion from "../components/Motion";
import CoinStage from "../components/CoinStage";

export default function Page() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Opening />
        <Journey />
        <Stats />
        <Campus />
        <Squad />
        <Partner />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <CoinStage />
    </>
  );
}
