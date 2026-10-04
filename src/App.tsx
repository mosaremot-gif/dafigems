import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Operations from "./components/Operations";
import "./App.css";
import AboutUs from "./components/AboutUs";
import ESG from "./components/ESG";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";
import BrokerPage from "./components/BrokerPage";

function App(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-[#0E1012] text-white antialiased overflow-x-hidden w-full">
      <Header />
      <Hero />
      <AboutUs />
      <Operations />
      <ESG />
      <BrokerPage />
      <ContactCTA />
      <Footer />

    </div>
  );
}

export default App;
