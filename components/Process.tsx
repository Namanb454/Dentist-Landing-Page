export function Process() {
    const steps = [
        {
            num: "01",
            title: "Consultation & Scan",
            desc: "We begin with a thorough consultation and a high-precision digital scan of your mouth using our modern intraoral scanners. No more messy traditional impressions."
        },
        {
            num: "02",
            title: "Digital Design",
            desc: "Our master technicians use CAD/CAM software to design your custom prosthetic, ensuring perfect occlusion, fit, and aesthetics tailored to your facial structure."
        },
        {
            num: "03",
            title: "Milling & Crafting",
            desc: "The design is sent to our highly accurate 5-axis milling units. We then hand-finish and glaze each piece to mimic the natural translucency of real teeth."
        },
        {
            num: "04",
            title: "Final Placement",
            desc: "Your dentist receives the pristine prosthetic ready for placement. We guarantee a seamless fit, dramatically reducing chair time and ensuring your complete satisfaction."
        }
    ];

    return (
        <section className="py-24 bg-aesthetics-dark text-white font-inter relative overflow-hidden">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[1px] bg-white/10 hidden lg:block"></div>

            <div className="container mx-auto px-8 relative z-10">
                <div className="mb-16">
                    <span className="block font-bold text-sm tracking-widest text-aesthetics-mint mb-4">WORKFLOW</span>
                    <h2 className="text-4xl md:text-5xl font-jost font-medium leading-tight">
                        How we create <br /> perfect smiles
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {steps.map((step, idx) => (
                        <div key={idx} className="relative group">
                            <div className="text-6xl font-jost font-bold text-white/5 mb-6 group-hover:text-aesthetics-mint/20 transition-colors duration-500">
                                {step.num}
                            </div>

                            {/* Timeline Dot (Desktop only) */}
                            <div className="hidden lg:block absolute top-[112px] left-0 w-3 h-3 rounded-full bg-aesthetics-mint z-20 shadow-[0_0_15px_rgba(175,203,203,0.5)]"></div>

                            <div className="lg:pt-16">
                                <h3 className="text-xl font-semibold mb-4 text-white font-jost tracking-wide">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-white/60 leading-relaxed font-light">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
