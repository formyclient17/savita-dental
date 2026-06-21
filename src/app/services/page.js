import {
  ShieldCheck,
  Zap,
  Smile,
  HeartPulse,
  Activity,
  Layers,
  Sparkles,
  Award
} from "lucide-react";
import Link from "next/link";

export default function Services() {
  const treatments = [
    {
      title: "Root Canal Treatment (RCT)",
      icon: <Zap className="w-8 h-8 text-brand-600" />,
      desc: "Save your natural tooth and eliminate deep decay or nerve pain. We specialize in advanced, single-sitting, pain-free Root Canal Treatments using precision digital rotary tools.",
      duration: "1 Sitting (approx. 45 mins)",
      benefits: ["Relieves dental pain immediately", "Prevents spread of infection", "Preserves natural chewing capability"]
    },
    {
      title: "Dental Implants",
      icon: <Layers className="w-8 h-8 text-brand-600" />,
      desc: "The ultimate long-term solution for missing teeth. Implants function like natural tooth roots and support secure crowns, restoring your bite, speech, and facial aesthetics.",
      duration: "2-3 Sittings over few months",
      benefits: ["Most durable replacement solution", "Prevents jawbone shrinkage", "Looks and feels like a real tooth"]
    },
    {
      title: "Braces & Invisible Aligners",
      icon: <Smile className="w-8 h-8 text-brand-600" />,
      desc: "Correct crowded, crooked, or misaligned teeth. We offer traditional metal braces, aesthetic ceramic braces, and premium invisible aligners for a comfortable, discreet smile transformation.",
      duration: "6 - 18 Months (Regular checks)",
      benefits: ["Improves bite alignment", "Easier to clean teeth", "Drastically boosts self-confidence"]
    },
    {
      title: "Teeth Cleaning & Whitening",
      icon: <Sparkles className="w-8 h-8 text-brand-600" />,
      desc: "Brighten your smile and restore gum health. Our scaling removes hardened plaque (tartar) and yellow stains, followed by advanced laser whitening for a sparkling white smile.",
      duration: "1 Sitting (approx. 30-60 mins)",
      benefits: ["Eliminates bad breath", "Removes stubborn stains", "Prevents gingivitis and gum bleeding"]
    },
    {
      title: "Restorations & Ceramic Crowns",
      icon: <Award className="w-8 h-8 text-brand-600" />,
      desc: "Restore decayed or broken teeth. We use high-strength composite tooth-colored fillings and durable metal-free zirconia crowns to reinforce and beautify damaged teeth.",
      duration: "1-2 Sittings",
      benefits: ["100% natural tooth-colored finish", "High strength and durability", "Protects weak teeth from fracture"]
    },
    {
      title: "Pediatric Dentistry (Kids)",
      icon: <HeartPulse className="w-8 h-8 text-brand-600" />,
      desc: "Specialized, friendly care for your child's developing teeth. From milk teeth fillings to cavity-preventing fluoride applications and sealants, we ensure a happy, fear-free experience.",
      duration: "1 Sitting",
      benefits: ["Gentle, fear-free treatments", "Prevents childhood tooth decay", "Promotes healthy permanent tooth growth"]
    }
  ];

  return (
    <div className="py-16 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
          Our Specialities
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
          Comprehensive Dental Services
        </h1>
        <p className="text-slate-600 max-w-3xl mx-auto text-base sm:text-lg">
          At Savita Dental Care, we provide advanced diagnostics and specialized dental treatments all under one roof, backed by years of experience and pain-free clinical techniques.
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-teal-50 shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div className="bg-brand-50 p-3.5 rounded-2xl">
                    {t.icon}
                  </div>
                  <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
                    {t.duration}
                  </span>
                </div>
                
                <div className="space-y-3">
                  <h3 className="font-heading font-bold text-xl text-slate-900">
                    {t.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {t.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Key Benefits:
                  </h4>
                  {t.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-2 text-xs text-slate-600">
                      <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl">
              Not sure which treatment is right for you?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Schedule a detailed diagnostic consultation with Dr. Suhag Patel and Dr. Rohit Patel. We will capture digital intra-oral views and explain our suggestions clearly.
            </p>
          </div>
          <div className="shrink-0 w-full md:w-auto">
            <Link
              href="/book"
              className="w-full md:w-auto inline-flex justify-center items-center space-x-2 bg-gradient-to-r from-brand-600 to-secondary-600 hover:from-brand-700 hover:to-secondary-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg active:scale-95 transition-all"
            >
              <span>Book Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
