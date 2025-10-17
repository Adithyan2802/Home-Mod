import AnimatedContent from "../components/AnimatedContent.tsx";

const Services = () => {
    const services = [
        {
            title: 'Precision 3D Modeling',
            description: 'Detailed and accurate 3D models for houses, buildings, and infrastructure projects.',
            icon: '/images/Modelling-logo.svg',
            spanCols: 'md:col-span-2',
            bg: 'bg-p5 bg-opacity-20'
        },
        {
            title: 'Photorealistic Rendering',
            description: 'Stunning, high-resolution renders that bring your designs to life.',
            icon: '/images/Rendering-logo.svg',
            spanCols: 'col-span-1',
            bg: 'bg-gray-50'
        },
        {
            title: 'Interior & Exterior Visualization',
            description: 'Visualize both the inside and outside of your designs with clarity.',
            icon: '/images/Visualisation-logo.svg',
            spanCols: 'col-span-1',
            bg: 'bg-gray-50'
        },
        {
            title: 'Virtual Walkthrough',
            description: 'Smooth and professional interactive walkthrough animations for immersive presentations.',
            icon: '/images/Virtual-logo.svg',
            spanCols: 'md:col-span-2',
            bg: 'bg-p5 bg-opacity-20'
        }
    ];



    return (
        <section className="mx-auto c-space px-6 py-16 md:px-16 bg-white">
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
            <div className="max-w-7xl mx-auto">
                <div className={"text-center"}>
                    <h1 className="h2 text-p2 mb-4">Designed to Elevate. Delivered with Clarity.</h1>
                    <p className="text-neutral-700 mb-10 body-1">From concept to completion, our services
                        are built to transform spaces into stories.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 grid-flow-dense gap-6 sm:auto-rows-[220px] md:auto-rows-[240px]">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`col-span-1 ${service.spanCols} ${service.bg} relative p-6 rounded-2xl shadow-p2 shadow-[0px_0px_12px_rgba(0,128,128,0.06)] border border-p2 h-full flex flex-col transition-transform duration-300 ease-out md:hover:scale-[1.01]`}
                        >
                            <img src={service.icon} alt="icon" className="w-12 h-12 mb-4" />
                            <h3 className="text-xl font-semibold text-p1 mb-2">{service.title}</h3>
                            <p className="text-p2 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>

            </div>
            </AnimatedContent>
        </section>
    );
};

export default Services;