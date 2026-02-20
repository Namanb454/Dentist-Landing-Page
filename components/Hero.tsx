import Image from "next/image";

export function Hero() {
    return (
        <section className="relative overflow-hidden bg-aesthetics-mint pt-32 pb-20">
            <div className="container mx-auto px-8 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">

                    <div className="lg:col-span-6 text-white text-left">
                        <h1 className="text-5xl lg:text-[4rem] font-medium font-jost text-white leading-[1.1] tracking-tight mb-8">
                            Your reliable partner in the world of prosthetics <br /> Aesthetics
                        </h1>
                        <p className="text-base text-white/80 leading-relaxed max-w-md font-light">
                            A digital dental laboratory that produces high-quality custom-made dental prosthetics. And a few more words for composition.
                        </p>
                    </div>

                    <div className="lg:col-span-4 relative flex justify-center">
                        <div className="relative w-full max-w-[300px] h-[400px] mx-auto mt-8 lg:mt-0">
                            {/* 3D Tooth/Implant Placeholder */}
                            <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl mix-blend-overlay"></div>
                            <img
                                src="https://images.unsplash.com/photo-1598256989800-fea5a18c6978?q=80&w=1000&auto=format&fit=crop"
                                alt="Dental Implant"
                                className="object-cover w-full h-full rounded-[40px] drop-shadow-2xl"
                                style={{ maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 70%)' }}
                            />

                            {/* Decorative dots based on the design */}
                            <div className="absolute top-1/4 right-0 w-8 h-8 rounded-full border-4 border-white/50 flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                            <div className="absolute bottom-1/3 left-0 w-8 h-8 rounded-full border-4 border-white/50 flex items-center justify-center">
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 flex flex-col gap-10 text-white justify-center">
                        <div>
                            <div className="text-4xl font-semibold font-jost mb-2">100+</div>
                            <div className="text-xs text-white/80 leading-snug">Years on the prosthetics market</div>
                        </div>
                        <div>
                            <div className="text-4xl font-semibold font-jost mb-2">12</div>
                            <div className="text-xs text-white/80 leading-snug">Years average seniority of employees</div>
                        </div>
                        <div>
                            <div className="text-4xl font-semibold font-jost mb-2">1000</div>
                            <div className="text-xs text-white/80 leading-snug">Successfully completed cases</div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
