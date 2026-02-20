import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";

export function Testimonials() {
    const reviews = [
        {
            name: "Sarah Jenkins",
            date: "October 2025",
            content: "The best dental experience I've ever had. The staff is incredibly welcoming, and Dr. Smith was gentle and walked me through every step of the procedure. I actually look forward to my cleanings now!",
        },
        {
            name: "David Chen",
            date: "September 2025",
            content: "I came in with a lot of anxiety about getting a root canal, but the team here made sure I was comfortable the entire time. It was fast, painless, and the recovery was exactly as they described.",
        },
        {
            name: "Emily Rodriguez",
            date: "August 2025",
            content: "My teeth whitening results are amazing! The clinic is spotless, modern, and very aesthetic. I felt like I was at a spa rather than a dentist's office. Highly recommend.",
        }
    ];

    return (
        <section id="testimonials" className="py-24 bg-slate-50 font-inter">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-aesthetics-mint font-semibold tracking-wide uppercase text-sm mb-3">Patient Stories</h2>
                    <h3 className="text-3xl md:text-5xl font-medium font-jost text-aesthetics-dark mb-4">Loved by our patients</h3>
                    <p className="text-slate-600 text-lg">
                        Don't just take our word for it. Read what our patients have to say about their experience with us.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <Card key={index} className="bg-white border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
                            <CardHeader className="pb-4">
                                <div className="flex text-amber-400 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-current" />
                                    ))}
                                </div>
                                <div className="text-lg text-slate-700 italic leading-relaxed">
                                    "{review.content}"
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                                    <div className="w-10 h-10 rounded-full bg-aesthetics-mint/20 flex items-center justify-center text-aesthetics-dark font-bold">
                                        {review.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-900">{review.name}</div>
                                        <div className="text-sm text-slate-500">{review.date}</div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
