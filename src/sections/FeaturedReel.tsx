// src/sections/FeaturedReel.tsx
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedContent from "../components/AnimatedContent.tsx";
import { BackgroundGradient } from "../components/backgroundGradient.tsx";
import { PulsatingButton } from "../components/PulsatingButton.tsx";
import { Link } from "react-scroll";

type Props = {
    src?: string;
    heading?: string;
    pad?: number;   // side/top padding (px)
    gapPx?: number; // small gap BELOW the sticky video (px)
    darkOverlay?: boolean;
};

const FeaturedReel: React.FC<Props> = ({
                                           src = "/media/Outdoor-Clip.mp4",
                                           heading = "We Bring Your Imagination to Reality.",
                                           pad = 20,
                                           gapPx = 20,
                                           darkOverlay = true,
                                       }) => {
    return (
        <div style={{ paddingLeft: pad, paddingRight: pad }} className="pt-5">
            {/* ✅ Heading ABOVE the video */}
            {heading && (
                <div className="my-12">
                    <p className=" text-center h2 text-p2">
                        {heading}
                    </p>
                </div>
            )}

            {/* Wrapper height = full viewport (for the sticky video) + a small gap */}
            <div className="relative" style={{ height: `calc(100vh + ${gapPx}px)` }}>
                <StickyVideo src={src} pad={pad} darkOverlay={darkOverlay} />
            </div>

            {/* Content sits immediately after the sticky; no huge white area */}
            <BelowCopy />
        </div>
    );
};

export default FeaturedReel;

/* ---------------- internals ---------------- */

const StickyVideo: React.FC<{ src: string; pad: number; darkOverlay: boolean }> = ({
                                                                                       src,
                                                                                       pad,
                                                                                       darkOverlay,
                                                                                   }) => {
    const targetRef = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["end end", "end start"],
    });

    // gentle zoom-out
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
    const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 0.6]);

    return (
        <motion.div
            ref={targetRef}
            className="sticky z-0 overflow-hidden rounded-3xl"
            style={{
                height: `calc(100vh - ${pad * 2}px)`,
                top: pad,
                scale,
            }}
        >
            <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover scale-105"
            />
            {darkOverlay && (
                <motion.div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />
            )}
        </motion.div>
    );
};

const BelowCopy: React.FC = () => {
    const ref = useRef<HTMLDivElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 85%", "start 55%"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [40, 0]);
    const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <motion.section
            ref={ref}
            style={{ y, opacity }}
            className="mx-auto max-w-6xl px-2 pb-20 md:pb-24"
        >
            <AnimatedContent
                distance={50}
                direction="vertical"
                reverse={false}
                duration={1}
                ease="power3.out"
                initialOpacity={0.2}
                animateOpacity
                scale={1.1}
                threshold={0.2}
                delay={0}
            >
                <h2 className="mb-4 h2 text-p2 text-center">Experience It Before It’s Built.</h2>
                <p className="mx-auto text-center body-1 text-neutral-700">
                    Walk through your design, review options together, and sign off with confidence.
                    Seamless across VR, desktop, tablet, and mobile.
                </p>

                <div className="mt-8 grid gap-8 md:grid-cols-3 md:justify-items-center text-center">
                    <div>
                        <BackgroundGradient
                            containerClassName="max-w-sm w-full mx-auto"
                            className="rounded-[22px] w-full p-4 sm:p-10 bg-white"
                        >
                            <Card title="Immersive Walkthroughs">
                                Step inside your space in real-time and feel scale, light, and flow.
                            </Card>
                        </BackgroundGradient>
                    </div>
                    <div>
                        <BackgroundGradient
                            containerClassName="max-w-sm w-full mx-auto"
                            className="rounded-[22px] w-full p-4 sm:p-10 bg-white"
                        >
                            <Card title="Faster Decisions">
                                Share interactive previews with stakeholders and align quickly.
                            </Card>
                        </BackgroundGradient>
                    </div>
                    <div>
                        <BackgroundGradient
                            containerClassName="max-w-sm w-full mx-auto"
                            className="rounded-[22px] w-full p-4 sm:p-10 bg-white"
                        >
                            <Card title="Pixel-Perfect Output">
                                Photoreal visuals and XR experiences tuned for every device.
                            </Card>
                        </BackgroundGradient>
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
                    <Link to="contact" smooth={true} duration={1000}>
                        <PulsatingButton className="px-8 py-2 transition duration-200 hover:bg-white hover:text-black hover:border hover:border-black hover:scale-105">
                            Get In Touch
                        </PulsatingButton>
                    </Link>
                </div>
            </AnimatedContent>
        </motion.section>
    );
};

const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-lg font-semibold text-p3 mb-2">{title}</h3>
        <p className="text-neutral-700 text-sm leading-relaxed">{children}</p>
    </div>
);