import "./App.css";
import Navbar from "./components/navbar";
import HeroSection from "./components/HeroSection";
import ImpactSection from "./components/ImpactSection";
import WorkSection from "./components/WorkSection";
import FeaturesSection from "./components/FeaturesSection";
import ApproachSection from "./components/ApproachSection";
import ProcessSection from "./components/ProcessSection";
import TestimonialSection from "./components/TestimonialSection";
import AppointmentSection from "./components/AppointmentSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ImpactSection />
      <WorkSection />
      <FeaturesSection />
      <ApproachSection />
      <ProcessSection />
      <TestimonialSection />
      <AppointmentSection />
      <Footer />
    </>
  );
}

export default App;
