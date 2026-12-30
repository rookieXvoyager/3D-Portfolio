import Hero from "./sections/Hero"
import ShowCaseSection from "./sections/ShowCaseSection"
import NavBar from "./components/NavBar"
import FeatureCards from "./sections/FeatureCards"
import EducationSection from "./sections/EducationSection"
import TechStack from "./sections/TechStack"
import Contact from "./sections/Contact"
import FooterSection from "./sections/FooterSection"
const App = () => {
  return (<>
  <NavBar/>
   <Hero/>
   <ShowCaseSection/>
   <FeatureCards/>
   <EducationSection/>
   <TechStack/>
   <Contact/>
   <FooterSection/>
   </>
  )
}

export default App
