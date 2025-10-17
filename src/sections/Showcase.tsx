// src/components/Showcase.tsx
import { useEffect, useMemo, useRef, useState } from "react";

type Clip = {
    key: string;
    label: string;
    src: string;
    tagline: string;
    icon: string;
};

type ShowcaseProps = {
    clips?: Clip[];
    autoIntervalSec?: number; // defaults to 30
};

const COLORS = {
    p2: "#005050",
    p4: "#006666",
};

export default function Showcase({
                                     autoIntervalSec = 10,
                                     clips,
                                 }: ShowcaseProps) {
    const ITEMS: Clip[] = useMemo(
        () =>
            clips ?? [
                {
                    key: "development",
                    label: "Crafting the Vision",
                    src: "/media/Development-Clip.mp4",
                    tagline: "We share progress instantly — from concept to sign-off in record time.",
                    icon:"/images/Development-logo.svg"
                },
                {
                    key: "vr",
                    label: "Step Inside",
                    src: "/media/VR-Clip.mp4",
                    tagline: "Experience designs in immersive VR—walk, look, and decide with confidence.",
                    icon:"/images/VR-logo.svg"
                },
                {
                    key: "indoor",
                    label: "Edit & Explore",
                    src: "/media/Indoor-Clip.mp4",
                    tagline: "Instantly tweak designs and see changes come alive.",
                    icon:"/images/Indoor-logo.svg"
                },
            ],
        [clips]
    );

    const [active, setActive] = useState(0);
    const sectionRef = useRef<HTMLElement | null>(null);
    const videoRefs = useRef<HTMLVideoElement[]>([]);
    const autoTimerRef = useRef<number | null>(null);

    // Only play the active video & only when section is in view
    useEffect(() => {
        let inView = false;

        const applyPlayState = () => {
            videoRefs.current.forEach((vid, i) => {
                if (!vid) return;
                if (inView && i === active) {
                    vid.play().catch(() => {});
                } else {
                    vid.pause();
                }
            });
        };

        const el = sectionRef.current;
        if (!el) return;

        const io = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
                applyPlayState();
            },
            { threshold: 0.5 }
        );
        io.observe(el);

        applyPlayState();

        return () => io.disconnect();
    }, [active]);

    // Auto-cycle every N seconds; reset when user clicks
    const clearAuto = () => {
        if (autoTimerRef.current) {
            window.clearTimeout(autoTimerRef.current);
            autoTimerRef.current = null;
        }
    };
    const scheduleAuto = () => {
        clearAuto();
        if (!autoIntervalSec || autoIntervalSec <= 0) return;
        autoTimerRef.current = window.setTimeout(() => {
            setActive((i) => (i + 1) % ITEMS.length);
        }, autoIntervalSec * 1000) as unknown as number;
    };
    useEffect(() => {
        scheduleAuto();
        return clearAuto;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active, autoIntervalSec]);

    const onSelect = (i: number) => {
        setActive(i);
        scheduleAuto();
    };

    return (
        <section ref={sectionRef} className="relative mx-auto c-space px-6 py-14 md:px-16 bg-white flex items-center justify-center">
            <div className="max-w-7xl">
                {/* Title */}
                <div className="mb-8 md:mb-10 text-center">
                    <h2
                        className="h2 text-p2 mb-4"
                    >
                        From Blueprint to Beyond.
                    </h2>
                    <p className="text-neutral-700 body-1 text-opacity-90">
                        Design, experience, and perfect your vision — anytime, anywhere.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left: expanding buttons (desktop left, mobile/tablet below) */}
                    <div className="order-2 lg:order-1 lg:col-span-3">
                        <div className="lg:h-full lg:flex lg:flex-col lg:justify-stretch">
                            <div className="flex lg:flex-col gap-3 h-full">
                                {ITEMS.map((item, i) => {
                                    const selected = i === active;
                                    const grow = selected ? 2 : 1; // bigger when active

                                    return (
                                        <button
                                            key={item.key}
                                            onClick={() => onSelect(i)}
                                            aria-pressed={selected}
                                            className={`rounded-2xl text-left font-semibold transition-colors focus:outline-none focus:ring-0 w-full ${
                                                selected ? "shadow" : ""
                                            }`}
                                            style={{
                                                flex: `${grow} 1 0`,
                                                transition:
                                                    "flex-grow 350ms ease, background-color 200ms ease, color 200ms ease, padding 200ms ease, border-color 200ms ease",
                                                // Expanded (selected)
                                                backgroundColor: selected
                                                    ? COLORS.p2
                                                    : "rgba(178,216,216,0.12)",
                                                color: selected ? "#ffffff" : "rgba(0,76,76,1)", // richer teal text
                                                border: selected
                                                    ? `1px solid ${COLORS.p2}` // solid dark teal
                                                    : "2px solid rgba(0,128,128,1)", // slightly stronger border
                                                padding: selected ? "20px 20px" : "14px 16px",
                                                borderRadius: 16,
                                                boxShadow: selected
                                                    ? "0 0px 18px rgba(0,128,128,0.9)" // teal glow
                                                    : "none",
                                            }}
                                        >
                                            <div
                                                className="opacity-90"
                                                style={{
                                                    fontSize: selected ? 20 : 18,
                                                    // Label color: white when expanded; p3@70% when collapsed (handled by button color)
                                                }}
                                            >
                                                {item.label}
                                            </div>

                                            {/* Subtitle shows only when expanded */}
                                            {selected && (
                                                <div
                                                    className="mt-2 font-normal"
                                                >
                                                    {item.tagline}
                                                    <img
                                                        src={item.icon}
                                                        alt={`${item.label} icon`}
                                                        className="w-10 h-10 mt-4"
                                                    />
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right: video area */}
                    <div className="order-1 lg:order-2 lg:col-span-9">
                        <div className="relative w-full">
                            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-2xl bg-black/5">
                                {ITEMS.map((item, i) => {
                                    const isActive = i === active;
                                    return (
                                        <video
                                            key={item.key}
                                            ref={(el) => {
                                                if (el) videoRefs.current[i] = el;
                                            }}
                                            src={item.src}
                                            muted
                                            playsInline
                                            loop
                                            preload="metadata"
                                            className={`scale-110 absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                                                isActive ? "opacity-100" : "opacity-0"
                                            }`}
                                            onLoadedData={() => {
                                                if (isActive) videoRefs.current[i]?.play().catch(() => {});
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}