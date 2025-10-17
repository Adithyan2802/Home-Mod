import Header from "./sections/Header.tsx";
import Hero from "./sections/Hero.tsx";
import Services from "./sections/Services.tsx";
import Footer from "./sections/Footer.tsx";
import Highlights from "./sections/Highlights.tsx";
import Portfolio from "./sections/Portfolio.tsx";
import Contact from "./sections/Contact.tsx";
import Collaborators from "./sections/Collaborators.tsx";
import FeaturedReel from "./sections/FeaturedReel.tsx";
import Showcase from "./sections/Showcase.tsx";
import Partition from "./sections/Partition.tsx";

const App = () => {
    return (
        <main className={"overflow-hidden scroll-smooth"}>
            <Header/>
            <Hero/>
            <FeaturedReel/>
            <Services/>
            <Partition/>
            <Showcase/>
            <Partition/>
            <Highlights/>
            <Collaborators/>
            <Portfolio/>
            <Contact/>
            <Footer/>
        </main>
    )
}
export default App
