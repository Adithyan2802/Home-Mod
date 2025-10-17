import { useRef, useState, useCallback, type FormEvent, type ChangeEvent } from "react";
import emailjs from "@emailjs/browser";
import { DotPattern } from "../components/DotPattern.tsx";
import StatefulButton from "../components/StatefulButton.tsx";
import React from "react";

/** Memoized background so typing in the form doesn't re-render it */
const DotBG = React.memo(function DotBG() {
    return (
        <DotPattern
            glow
            width={26}      // a touch sparser than 22 => less GPU work, still pretty
            height={26}
            cr={1.1}
            className="text-p1/70 opacity-80 -z-10 pointer-events-none"
        />
    );
});

const Contact = () => {
    const formRef = useRef<HTMLFormElement | null>(null);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
    });

    // useCallback keeps the same function instance between renders
    const handleChange = useCallback(
        (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            const { name, value } = e.target;
            setForm((prev) => ({ ...prev, [name]: value }));
        },
        []
    );

    const handleSubmit = useCallback(
        (e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            setLoading(true);
            setStatus("idle");

            emailjs
                .send(
                    import.meta.env.VITE_EMAILJS_SERVICE_ID,
                    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                    {
                        from_name: form.name,
                        from_email: form.email,
                        from_phone: form.phone,
                        company: form.company,
                        message: form.message,
                    },
                    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
                )
                .then(() => {
                    setLoading(false);
                    setStatus("success");
                    setForm({ name: "", email: "", phone: "", company: "", message: "" });
                    window.setTimeout(() => setStatus("idle"), 4000);
                })
                .catch((error) => {
                    setLoading(false);
                    setStatus("error");
                    console.error(error);
                    window.setTimeout(() => setStatus("idle"), 4000);
                });
        },
        [form]
    );

    return (
        <section
            id="contact"
            className="min-h-[920px] c-space relative py-16 px-6 md:px-16 flex items-center justify-center overflow-hidden"
        >
            {/* Background is now its own memoized component (no re-render while typing) */}
            <DotBG />

            <div className="relative z-10 max-w-5xl w-full rounded-2xl bg-white shadow-xl ring-1 ring-black/5">
                <div className="p-6 md:p-10">
                    <h2 className="h2 text-gray-800 mb-4">Bring Your Project to Life</h2>
                    <p className="text-xl italic text-p2 mb-6">Tell us your vision — we’ll make it immersive.</p>
                    <p className="text-p2 mb-10">
                        Fill out the form below and our team will contact you shortly.
                    </p>

                    <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col space-y-2">
                            <label className="text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                autoComplete="name"
                                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-p3"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="flex flex-col space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                autoComplete="email"
                                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-p3"
                                placeholder="johndoe@example.com"
                            />
                        </div>

                        <div className="flex flex-col space-y-2">
                            <label className="text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                                inputMode="tel"
                                autoComplete="tel"
                                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-p3"
                                placeholder="+61 412 345 678"
                            />
                        </div>

                        <div className="flex flex-col space-y-2">
                            <label className="text-sm font-medium text-gray-700">Company Name</label>
                            <input
                                type="text"
                                name="company"
                                value={form.company}
                                onChange={handleChange}
                                autoComplete="organization"
                                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-p3"
                                placeholder="Company or Business Name"
                            />
                        </div>

                        <div className="col-span-1 md:col-span-2 flex flex-col space-y-2">
                            <label className="text-sm font-medium text-gray-700">Project Description</label>
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-p3"
                                placeholder="Describe your project needs or ask us anything..."
                            />
                        </div>

                        <div className="col-span-1 md:col-span-2">
                            <StatefulButton loading={loading} status={status}>
                                Send Message
                            </StatefulButton>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;