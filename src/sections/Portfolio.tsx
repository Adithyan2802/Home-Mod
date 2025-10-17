import { useEffect, useMemo, useState } from "react";
import Masonry from "../components/Masonry.tsx";

const Portfolio = () => {
    const items = [
        { id: "1",  img: "/images/samples/s1.webp",  url: "/images/samples/s1.webp",  height: 400 },
        { id: "2",  img: "/images/samples/s2.webp",  url: "/images/samples/s2.webp",  height: 410 },
        { id: "3",  img: "/images/samples/s3.webp",  url: "/images/samples/s3.webp",  height: 350 },
        { id: "4",  img: "/images/samples/s4.webp",  url: "/images/samples/s4.webp",  height: 450 },
        { id: "5",  img: "/images/samples/s5.webp",  url: "/images/samples/s5.webp",  height: 400 },
        { id: "6",  img: "/images/samples/s6.webp",  url: "/images/samples/s6.webp",  height: 480 },
        { id: "7",  img: "/images/samples/s7.webp",  url: "/images/samples/s7.webp",  height: 1000 },
        { id: "8",  img: "/images/samples/s8.webp",  url: "/images/samples/s8.webp",  height: 400 },
        { id: "9",  img: "/images/samples/s9.webp",  url: "/images/samples/s9.webp",  height: 600 },
        { id: "10", img: "/images/samples/s10.webp", url: "/images/samples/s10.webp", height: 400 },
        { id: "11", img: "/images/samples/s11.webp", url: "/images/samples/s11.webp", height: 600 },
        { id: "12", img: "/images/samples/s12.webp", url: "/images/samples/s12.webp", height: 300 },
        { id: "13", img: "/images/samples/s13.webp", url: "/images/samples/s13.webp", height: 530 },
        { id: "14", img: "/images/samples/s14.webp", url: "/images/samples/s14.webp", height: 500 },
        { id: "15", img: "/images/samples/s15.webp", url: "/images/samples/s15.webp", height: 400 },
        { id: "16", img: "/images/samples/s16.webp", url: "/images/samples/s16.webp", height: 300 },
    ];

    // 3 items on mobile/tablet, 4 on desktop
    const initialCount = useResponsiveInitialCount();
    const [showAll, setShowAll] = useState(false);
    const visible = useMemo(
        () => (showAll ? items : items.slice(0, initialCount)),
        [showAll, items, initialCount]
    );

    return (
        <section className="c-space relative px-6 md:px-16 bg-p1 flex justify-center overflow-hidden py-16 md:py-24">
            <div className="w-full max-w-7xl">
                <div className="text-center mb-12 md:mb-16 pt-6 md:pt-24">
                    <h1 className="h4 mb-4 text-white">Crafted with Vision. Built with Precision.</h1>
                    <p className="text-white mb-10 body-1 text-opacity-80">
                        Every render tells a story — of imagination, intention, and detail. Explore a curated
                        collection of our finest visual work, where architecture meets art and ideas come to life.
                    </p>
                </div>

                <div className="relative pb-16 md:pb-24">
                    <Masonry
                        items={visible}
                        ease="back.out"
                        duration={0.6}
                        stagger={0.05}
                        animateFrom="center"
                        scaleOnHover={false}
                        hoverScale={1}
                        blurToFocus={false}
                        colorShiftOnHover={false}
                    />

                    {!showAll && items.length > initialCount && (
                        <>
                            {/* subtle fade to indicate more */}
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 md:h-24 bg-gradient-to-t from-p1 to-transparent" />
                            {/* button sits closer on mobile */}
                            <div className="absolute left-1/2 -bottom-5 md:-bottom-6 -translate-x-1/2">
                                <button
                                    onClick={() => setShowAll(true)}
                                    className="px-5 py-2 rounded-full bg-[#006666] text-white font-semibold border border-[#66b2b2] shadow-[0_8px_20px_rgba(0,102,102,0.25)] hover:scale-105 transition"
                                >
                                    Show more
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;

/* --- helper: choose initial visible count by breakpoint --- */
function useResponsiveInitialCount() {
    const [count, setCount] = useState(3); // default

    useEffect(() => {
        const mqBigPhone = window.matchMedia("(min-width: 425px) and (max-width: 767px)");
        const mqTablet = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
        const mqLarge = window.matchMedia("(min-width: 1024px)");

        const update = () => {
            if (mqLarge.matches) setCount(4);          // iPad Pro & desktops
            else if (mqTablet.matches) setCount(3);    // iPad mini/air
            else if (mqBigPhone.matches) setCount(4);  // Mobile L (eg: iPhone 15 Pro)
            else setCount(3);                          // smaller mobiles
        };

        update();

        mqBigPhone.addEventListener("change", update);
        mqTablet.addEventListener("change", update);
        mqLarge.addEventListener("change", update);

        return () => {
            mqBigPhone.removeEventListener("change", update);
            mqTablet.removeEventListener("change", update);
            mqLarge.removeEventListener("change", update);
        };
    }, []);

    return count;
}