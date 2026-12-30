import Hero from "./sections/Hero"
import ShowCaseSection from "./sections/ShowCaseSection"
import NavBar from "./components/NavBar"
import FeatureCards from "./sections/FeatureCards"
import CredentialsSection from "./sections/CredentialsSection"
import TechStack from "./sections/TechStack"
import Contact from "./sections/Contact"
import FooterSection from "./sections/FooterSection"
const App = () => {
  return (<>
  <NavBar/>
   <Hero/>
   <ShowCaseSection/>
   <FeatureCards/>
   <CredentialsSection/>
   <TechStack/>
   <Contact/>
   <FooterSection/>
   </>
  )
}

export default App
