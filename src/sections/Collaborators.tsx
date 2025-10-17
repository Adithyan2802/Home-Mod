import { Home, Ruler, PencilRuler, Building2 } from "lucide-react";
import {BorderBeam} from "../components/BorderBeam.tsx";

const collaborators = [
    {
        title: "Homeowners & Renovators",
        icon: <Home size={32} className="text-p2" />,
        description: "Bespoke 3D renders tailored for personal projects and dream homes.",
    },
    {
        title: "Architectural Studios",
        icon: <Ruler size={32} className="text-p2" />,
        description: "Visual storytelling for architectural concepts with precision.",
    },
    {
        title: "Design Professionals",
        icon: <PencilRuler size={32} className="text-p2" />,
        description: "Support for designers needing clean, elegant visualizations.",
    },
    {
        title: "Construction Companies",
        icon: <Building2 size={32} className="text-p2" />,
        description: "Accelerate planning & approvals with detailed architectural renders.",
    },
];

const Collaborators = () => {
    return (
        <section className="pb-20 bg-white text-p3">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-p2 text-4xl font-bold mb-4">We Collaborate With Visionaries</h2>
                <p className="text-neutral-700 body-1 text-opacity-90 mb-12 max-w-4xl mx-auto">
                    Whether you're sketching your dream home or scaling up your next development, we’re here to
                    visualize your ideas with striking clarity.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                {collaborators.map((item, idx) => (
                    <div
                        key={idx}
                        className="p-6 bg-p4/5 rounded-xl relative group overflow-hidden"
                    >
                        {/* animated border */}
                        <BorderBeam thickness={2} speedSec={10} from="#006666" via="#006666" to="transparent" />
                        <div className="mb-4 flex justify-center">{item.icon}</div>
                        <h3 className="font-semibold text-lg text-p2 mb-2">{item.title}</h3>
                        <p className="text-sm text-p3">{item.description}</p>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )
}
export default Collaborators
