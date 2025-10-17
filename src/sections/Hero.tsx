import {motion} from "framer-motion";
import GradientText from "../components/GradientText.tsx";
import {PulsatingButton} from "../components/PulsatingButton.tsx";
import {Link} from "react-scroll";

const Hero = () => {
    return (
        <section
            className={"relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_250%_100%_at_bottom_right,#004C4C,#F7F8FA_66%)]"}>

            <div
                className="container mx-auto relative z-10 flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 pt-24">
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                    <div className="text-4xl md:text-5xl font-black text-black mb-5">
                        Turn Your House Plans Into
                        <GradientText
                            colors={["#004c4c", "#006666", "#008080", "#66b2b2", "#b2d8d8"]}
                            animationSpeed={5}
                            showBorder={false}
                            className="h2 font-black tracking-wide bg-transparent"
                        >
                            IMMERSIVE XR EXPERIENCES
                        </GradientText>
                    </div>
                    <p className="mt-7 mb-14 body-1 max-md:mb-10 text-black">
                        Walkable · Collaborate · Measure · Share Across Devices
                    </p>
                    <div className="flex justify-center lg:justify-start">
                        <Link
                            to="contact"
                            smooth={true}
                            duration={1000} // scroll speed in ms
                        >
                            <PulsatingButton
                                className="px-8 py-2 transition duration-200 hover:bg-white hover:text-black hover:border hover:border-black hover:scale-105">Get
                                In Touch</PulsatingButton>
                        </Link>
                    </div>
                </div>

                <div className="w-full lg:w-1/2 mt-12 lg:mt-0 flex justify-center pointer-events-none m-5">
                    <motion.img
                        src="/images/hero.webp"
                        className="max-w-full h-auto object-contain"
                        alt="hero"
                        animate={{
                            translateY: [-40,30],
                        }}
                        transition={{
                            repeat: Infinity,
                            repeatType: "mirror",
                            duration: 3,
                            ease:"easeInOut",
                        }}
                    />
                </div>
            </div>
        </section>
    )
}
export default Hero
