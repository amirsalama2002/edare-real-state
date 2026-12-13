import LuxuryHero from "../Server/LuxuryHero";
import PhilosophySection from "../Server/PhilosophySection";
import ServerSection from "../Server/ServerSection"; 
import FuturisticServerSection from "../Server/FuturisticServerSection";
import LuxuryEstateSection from "../Server/LuxuryEstateSection";
import VisionaryTeam from "../Server/VisionaryTeam";



export default function Services() {
  return (
    <div>
      <LuxuryHero/>
      <PhilosophySection/>
      <ServerSection />
      <FuturisticServerSection/>
      <LuxuryEstateSection/>
      <VisionaryTeam/>
    </div>
  )
}
