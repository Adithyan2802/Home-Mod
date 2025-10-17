// components/BorderBeam.tsx
"use client";

import { cn } from "../lib/utils";
import { motion } from "motion/react";

type Props = {
    className?: string;
    thickness?: number;     // border thickness
    speedSec?: number;      // rotation speed
    from?: string;          // start color
    via?: string;           // mid color
    to?: string;            // end color
};

export function BorderBeam({
                               className,
                               thickness = 2,
                               speedSec = 8,
                               from = "#006666",   // p2
                               via = "#006666",    // p4
                               to = "transparent",
                           }: Props) {
    return (
        <div
            className={cn(
                // make sure this sits above the card bg but below content clicks
                "pointer-events-none absolute inset-0 z-10 rounded-[inherit]",
                // mask so only the border ring shows (works in Safari & Chrome)
                "p-[1px]",
                className
            )}
            style={{
                // CSS masking trick: only show the ring
                WebkitMask:
                    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
            } as React.CSSProperties}
        >
            <motion.div
                className="absolute inset-0 rounded-[inherit]"
                style={{
                    // the animated gradient
                    background: `conic-gradient(${from}, ${via}, ${to})`,
                    padding: thickness, // ring thickness
                }}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, ease: "linear", duration: speedSec }}
            />
        </div>
    );
}