import Image from "next/image";

export function Technology() {
    return (
        <section className="py-24 bg-slate-50 font-inter text-aesthetics-dark relative">
            <div className="container mx-auto px-8 max-w-6xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <div className="order-2 lg:order-1">
                        <span className="block font-bold text-sm tracking-widest text-slate-400 mb-4">TECHNOLOGY</span>
                        <h2 className="text-4xl md:text-5xl font-jost font-medium leading-tight mb-6">
                            Precision driven by <br /> modern tech
                        </h2>
                        <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
                            We leverage the industry's most advanced digital dentistry equipment. From intraoral scanning to 3D printing and 5-axis CAD/CAM milling, our technology ensures uncompromised precision and the highest aesthetic standards for every restoration.
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Digital Intraoral Impressions",
                                "Advanced CAD/CAM Design",
                                "5-Axis Precision Milling",
                                "High-Resolution 3D Printing"
                            ].map((tech, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-aesthetics-mint/20 flex items-center justify-center flex-shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-aesthetics-mint"></div>
                                    </div>
                                    <span className="font-medium text-slate-800">{tech}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
                        <div className="relative h-64 rounded-2xl overflow-hidden mt-8 shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop"
                                alt="Lab Equipment"
                                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="relative h-64 rounded-2xl overflow-hidden mb-8 shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop"
                                alt="Dental scan"
                                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
