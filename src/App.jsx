import Navbar from "./Companenet/Navbar";
import Hero from "./Companenet/Hero";
import CompanyLogo from "./Companenet/CompanyLogo";
import SectionTwo from "./Companenet/SectionTwo";
import SectionLast from "./Companenet/SectionLast";
import SectionFour from "./Companenet/SectionFour";
import SectionFive from "./Companenet/SectionFive";
import SectionSix from "./Companenet/SectionSix";
import SectionSeven from "./Companenet/SectionSeven";
import SectionEight from "./Companenet/SectionEight";
import SectionNine from "./Companenet/SectionNine";
import Footler from "./Companenet/Footler";


const App = () => {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className="absolute -top-28 -left-28 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 blur-[80px]">
        {" "}
      </div>
      <div className="overflow-hidden">
        <Navbar />
        <div className="md:px-20">
          <Hero />
          <CompanyLogo />
        </div>
        <SectionTwo />
        <div className="md:px-20">
          <SectionLast />
          <SectionFour />
          <SectionFive />
          <SectionSix />
          <SectionSeven />
          <SectionEight />
          <SectionNine />
          <Footler/>
        </div>
      </div>
    </main>
  );
};

export default App;
