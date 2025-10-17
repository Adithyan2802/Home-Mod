import { motion, AnimatePresence } from "framer-motion";
import { Check, X, Loader2, Send } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
    loading?: boolean;
    status?: "idle" | "success" | "error";
    children: React.ReactNode;          // button label
    idleIcon?: ReactNode;               // icon when idle (default paper-plane)
    onClick?: () => void;
    type?: "button" | "submit";
    className?: string;
    disabled?: boolean;
};

export default function StatefulButton({
                                           loading,
                                           status = "idle",
                                           children,
                                           idleIcon,
                                           onClick,
                                           type = "submit",
                                           className = "",
                                           disabled,
                                       }: Props) {
    const isDisabled = disabled || loading;

    const base =
        "relative w-full rounded-lg py-3 font-semibold transition-all duration-300 focus:outline-none focus:ring-0";
    const idleStyles = "bg-p1 text-white hover:bg-p1/90";
    const successStyles = "bg-emerald-600 text-white";
    const errorStyles = "bg-rose-600 text-white";

    const currentStyles =
        status === "success" ? successStyles :
            status === "error"   ? errorStyles   :
                idleStyles;

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={isDisabled}
            className={`${base} ${currentStyles} ${className} disabled:opacity-70 disabled:cursor-not-allowed`}
        >
            {/* subtle ring/glow */}
            <span
                className={`pointer-events-none absolute inset-0 rounded-lg ${
                    status === "idle" || loading ? "ring-1 ring-p4/40" : "ring-1 ring-black/10"
                }`}
            />

            <div className="relative flex items-center justify-center">
                <AnimatePresence mode="popLayout" initial={false}>
                    {loading ? (
                        <motion.span
                            key="loading"
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                        >
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Sending…</span>
                        </motion.span>
                    ) : status === "success" ? (
                        <motion.span
                            key="success"
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                        >
                            <Check className="h-5 w-5" />
                            <span>Sent!</span>
                        </motion.span>
                    ) : status === "error" ? (
                        <motion.span
                            key="error"
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                        >
                            <X className="h-5 w-5" />
                            <span>Try again</span>
                        </motion.span>
                    ) : (
                        <motion.span
                            key="idle"
                            className="flex items-center gap-2"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                        >
                            {/* Idle icon here */}
                            {idleIcon ?? <Send className="h-5 w-5" />}
                            <span>{children}</span>
                        </motion.span>
                    )}
                </AnimatePresence>
            </div>

            {/* sheen on hover (idle only) */}
            <AnimatePresence>
                {(status === "idle" && !loading) && (
                    <motion.span
                        key="sheen"
                        className="pointer-events-none absolute inset-0 rounded-lg overflow-hidden"
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                    >
                        <span className="absolute -inset-x-1 -top-1 h-1/2 bg-gradient-to-b from-white/10 to-transparent" />
                    </motion.span>
                )}
            </AnimatePresence>
        </button>
    );
}