import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactCTA() {
    return (
        <section className="py-24 bg-aesthetics-dark relative overflow-hidden font-inter">
            {/* Decorative background shapes */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-aesthetics-mint rounded-full blur-[100px] opacity-20"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-96 h-96 bg-aesthetics-gray rounded-full blur-[100px] opacity-20"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="text-white">
                        <h2 className="text-3xl md:text-5xl font-medium font-jost mb-6 leading-tight">
                            Ready to perfect your smile?
                        </h2>
                        <p className="text-teal-100 text-lg mb-8 max-w-lg leading-relaxed">
                            Book your appointment today and take the first step towards exceptional dental health. Our team is ready to provide you with the care you deserve.
                        </p>

                        <div className="flex flex-col gap-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-aesthetics-mint/50 p-3 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg text-white">Call Us Directly</h4>
                                    <p className="text-teal-100">(555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-aesthetics-mint/50 p-3 rounded-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg text-white">Visit Our Clinic</h4>
                                    <p className="text-teal-100">123 Wellness Way, Suite 100<br />Medical District, NY 10001</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-2xl">
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">Request an Appointment</h3>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">First Name</label>
                                    <Input placeholder="John" className="bg-slate-50 border-slate-200 focus-visible:ring-teal-500" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-700">Last Name</label>
                                    <Input placeholder="Doe" className="bg-slate-50 border-slate-200 focus-visible:ring-teal-500" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Email Address</label>
                                <Input type="email" placeholder="john@example.com" className="bg-slate-50 border-slate-200 focus-visible:ring-teal-500" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                <Input type="tel" placeholder="(555) 000-0000" className="bg-slate-50 border-slate-200 focus-visible:ring-teal-500" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">How can we help you?</label>
                                <Textarea placeholder="Describe your dental needs..." className="bg-slate-50 border-slate-200 focus-visible:ring-teal-500 min-h-[100px]" />
                            </div>
                            <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white h-12 text-base font-semibold mt-4">
                                Send Request
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
