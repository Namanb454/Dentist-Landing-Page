import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Smile, ShieldCheck, Stethoscope, BriefcaseMedical, Scissors } from "lucide-react";

export function Services() {
    const services = [
        {
            title: "General Dentistry",
            description: "Routine checkups, cleanings, and preventive care to keep your teeth healthy.",
            icon: <Stethoscope className="w-6 h-6 text-teal-600" />,
        },
        {
            title: "Cosmetic Procedures",
            description: "Teeth whitening, veneers, and bonding to give you a flawless, bright smile.",
            icon: <Sparkles className="w-6 h-6 text-teal-600" />,
        },
        {
            title: "Orthodontics",
            description: "Clear aligners and traditional braces for patients of all ages.",
            icon: <Smile className="w-6 h-6 text-teal-600" />,
        },
        {
            title: "Dental Implants",
            description: "Permanent, natural-looking replacements for missing teeth.",
            icon: <ShieldCheck className="w-6 h-6 text-teal-600" />,
        },
        {
            title: "Oral Surgery",
            description: "Safe and comfortable tooth extractions including wisdom teeth removal.",
            icon: <BriefcaseMedical className="w-6 h-6 text-teal-600" />,
        },
        {
            title: "Root Canals",
            description: "Painless endodontic therapy to save inflamed or infected teeth.",
            icon: <Scissors className="w-6 h-6 text-teal-600" />,
        }
    ];

    return (
        <section id="services" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-teal-600 font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Dental Care</h3>
                    <p className="text-slate-600 text-lg">
                        We offer a full range of dental services under one roof, utilizing the latest technology for comfortable and effective treatments.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="group border-slate-100 shadow-sm hover:shadow-xl hover:border-teal-100 transition-all duration-300">
                            <CardHeader>
                                <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-teal-100 transition-transform">
                                    {service.icon}
                                </div>
                                <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                                    {service.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base leading-relaxed text-slate-600">
                                    {service.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
