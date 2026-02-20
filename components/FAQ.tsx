import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
    const faqs = [
        {
            question: "How long does it take to make a custom prosthetic?",
            answer: "The timeline depends on the complexity of the case, but typically takes between 1 to 3 weeks. Our in-house laboratory ensures a fast and reliable turnaround without compromising on quality."
        },
        {
            question: "Do you offer warranties on your work?",
            answer: "Yes, we stand behind our craftsmanship. We offer extended warranties on all our prosthetics and implants, ensuring peace of mind for both doctors and patients."
        },
        {
            question: "What materials do you use for your crowns and bridges?",
            answer: "We use only premium, biocompatible materials including Zirconia, E.max (Lithium Disilicate), and high-grade titanium for implants to ensure maximum durability and aesthetics."
        },
        {
            question: "Can I request a rush order?",
            answer: "Yes, we accommodate rush orders for urgent cases for a small additional fee. Please contact our support team directly to discuss expedited timelines."
        }
    ];

    return (
        <section className="py-24 bg-white text-aesthetics-dark relative font-inter">
            <div className="container mx-auto px-8 max-w-4xl">
                <span className="block font-bold text-sm tracking-widest text-slate-400 mb-6">FAQ</span>
                <h2 className="text-4xl md:text-5xl font-jost font-medium leading-tight mb-12 text-slate-900">
                    Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200 py-2">
                            <AccordionTrigger className="text-left text-lg font-medium hover:no-underline hover:text-aesthetics-mint transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 leading-relaxed text-base pt-2 pb-6">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
