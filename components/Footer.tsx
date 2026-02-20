import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-aesthetics-dark text-slate-300 py-16 font-inter border-t border-aesthetics-dark/20">
            <div className="container mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-3 mb-6">
                            <svg className="w-8 h-8 fill-current text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8 2 4 4 4 10c0 5 3 6 3 9 0 1 1 2 2 2h6c1 0 2-1 2-2 0-3 3-4 3-9 0-6-4-8-8-8zm0 18H9c0-2-2-4-2-7 0-4 3-5 5-5s5 1 5 5c0 3-2 5-2 7h-3z" /></svg>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold tracking-widest leading-none font-jost text-white uppercase">Aesthetics</span>
                                <span className="text-[0.6rem] tracking-wider text-aesthetics-mint uppercase">teeth & function</span>
                            </div>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            Providing exceptional dental care with a focus on your comfort and long-term oral health. Your smile is our top priority.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6 font-jost tracking-wider">Quick Links</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#services" className="hover:text-aesthetics-mint transition-colors">Our Services</Link></li>
                            <li><Link href="#about" className="hover:text-aesthetics-mint transition-colors">About the Clinic</Link></li>
                            <li><Link href="#testimonials" className="hover:text-aesthetics-mint transition-colors">Patient Reviews</Link></li>
                            <li><Link href="#" className="hover:text-aesthetics-mint transition-colors">Book Appointment</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6 font-jost tracking-wider">Services</h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#" className="hover:text-aesthetics-mint transition-colors">General Dentistry</Link></li>
                            <li><Link href="#" className="hover:text-aesthetics-mint transition-colors">Cosmetic Dentistry</Link></li>
                            <li><Link href="#" className="hover:text-aesthetics-mint transition-colors">Orthodontics</Link></li>
                            <li><Link href="#" className="hover:text-aesthetics-mint transition-colors">Implants & Surgery</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6 font-jost tracking-wider">Clinic Hours</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            <li className="flex justify-between"><span>Monday - Friday</span> <span>8:00 AM - 6:00 PM</span></li>
                            <li className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 2:00 PM</span></li>
                            <li className="flex justify-between text-white/40"><span>Sunday</span> <span>Closed</span></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-sm text-white/40 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p>&copy; {new Date().getFullYear()} Aesthetics Studio. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
