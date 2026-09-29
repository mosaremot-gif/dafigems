import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Operations from "./components/Operations";
import "./App.css";
import AboutUs from "./components/AboutUs";
import ESG from "./components/ESG";

function App(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-[#0E1012] text-white antialiased overflow-x-hidden w-full">
      <Header />
      <Hero />
      <AboutUs />
      <Operations />
      <ESG />
    </div>
  );
}

export default App;
