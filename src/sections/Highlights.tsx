"use client"
import { motion } from "framer-motion";

const Highlights = () => {

    const reasons = [
        "Hyper-Realistic 3D Renders",
        "Seamless VR & XR Integration",
        "24-Hour Turnaround Available",
        "Interactive Indoor Walkthroughs",
        "Architect-Led Visualizations",
        "Free Revisions & Edits",
        "Precision-Built for Every Device",
        "Trusted by Industry Professionals",
    ];

    const repeatedReasons = [...reasons, ...reasons]; // Duplicate for  scroll

    return (
        <section className="mx-auto c-space px-6 py-16 md:px-16 bg-white">
            <div className={"text-center pb-6"}>
                <h1 className="h4 text-p2 mb-4">🏆 Why choose us?</h1>
            </div>

            {/* Masked container */}
            <div className="max-w-7xl mx-auto relative overflow-hidden w-full [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)]">
                {/* Scrolling track */}
                <motion.div
                    className="flex w-max gap-6 pr-6"
                    animate={{
                        translateX: "-50%",
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 20,
                        ease: "linear",
                        repeatType :"loop"
                    }}
                >
                    {repeatedReasons.map((reason, index) => (
                        <div
                            key={index}
                            className="min-w-[280px] p-6 bg-white/10 rounded-xl text-p1 text-center border border-white/20 shadow-md hover:scale-105 transition duration-300"
                        >
                            {reason}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
export default Highlights