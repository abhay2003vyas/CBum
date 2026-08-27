import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrainingCategories from "./components/TrainingCategories";
import FeaturedWorkout from "./components/FeaturedWorkout";
import Philosophy from "./components/Philosophy";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#080808] text-white min-h-screen">
      <Navbar />

      <main>
        <Hero />
        <TrainingCategories />
        <FeaturedWorkout />
        <Philosophy />
        <Stats />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;