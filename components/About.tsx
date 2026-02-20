import Image from "next/image";

export function About() {
    return (
        <section id="about" className="py-24 bg-slate-50 text-aesthetics-dark relative font-inter">
            <div className="container mx-auto px-8 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-16 items-start">

                    {/* Left Column - Image */}
                    <div className="relative">
                        <span className="absolute -top-10 left-0 font-bold text-sm tracking-widest text-slate-800">01</span>
                        <div className="relative w-full max-w-[400px] h-[500px] bg-slate-200 overflow-hidden mx-auto rounded-xl">
                            <img
                                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop"
                                alt="Dentist portrait"
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-100/50 to-transparent mix-blend-multiply pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Right Column - Text */}
                    <div className="mt-6 md:mt-0">
                        <h2 className="text-sm font-bold mb-6 text-slate-900 tracking-tight">About the project</h2>
                        <div className="text-xl md:text-2xl font-light text-slate-600 leading-relaxed mb-8 font-inter">
                            Aesthetics Studio is a modern dental laboratory. Our team includes qualified dental technicians who are constantly improving their skills and knowledge by participating in numerous courses and seminars both in Armenia and abroad.
                        </div>

                        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
                            <div>
                                <span className="font-bold text-slate-900">Project task:</span><br />
                                analyze competitors in a niche, identify weak points in their design. Based on the analysis, design the site in a style characteristic of the subject, but avoid banal and stereotyped solutions in layouts.
                            </div>
                            <div>
                                <span className="font-bold text-slate-900">Terms of the project:</span> a period of 2 weeks was agreed to complete the design.
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
