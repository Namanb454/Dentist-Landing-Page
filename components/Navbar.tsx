import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function Navbar() {
    return (
        <header className="absolute top-0 left-0 w-full z-50 pt-8 pb-4">
            <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between text-white">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8 2 4 4 4 10c0 5 3 6 3 9 0 1 1 2 2 2h6c1 0 2-1 2-2 0-3 3-4 3-9 0-6-4-8-8-8zm0 18H9c0-2-2-4-2-7 0-4 3-5 5-5s5 1 5 5c0 3-2 5-2 7h-3z" /></svg>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold tracking-widest leading-none font-jost text-white uppercase">Aesthetics</span>
                        <span className="text-[0.6rem] tracking-wider text-white/80 uppercase">teeth & function</span>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-wide">
                    <Link href="#about" className="hover:text-white/70 transition-colors">About us</Link>
                    <Link href="#services" className="hover:text-white/70 transition-colors">Services</Link>
                    <Link href="#news" className="hover:text-white/70 transition-colors">News</Link>
                    <Link href="#contact" className="hover:text-white/70 transition-colors">Contacts</Link>
                    <button className="flex items-center gap-1 hover:text-white/70 transition-colors">
                        EN <ChevronDown className="w-4 h-4" />
                    </button>
                </nav>

                {/* Contact Info */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex flex-col text-sm">
                        <a href="mailto:tulik@gmail.com" className="font-medium hover:underline">tulik@gmail.com</a>
                        <span className="text-[0.6rem] text-white/70">Write to us</span>
                    </div>
                    <div className="flex flex-col text-sm text-right">
                        <a href="tel:+347910000" className="font-medium hover:underline">+347-91-00-00</a>
                        <span className="text-[0.6rem] text-white/70 cursor-pointer hover:text-white/100">Request a call</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
