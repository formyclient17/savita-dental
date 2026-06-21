import { Award, ShieldCheck, Heart, Sparkles, CheckCircle2 } from "lucide-react";

export default function About() {
  const doctors = [
    {
      name: "Dr. Suhag Patel",
      role: "MDS - Endodontist & Implantologist",
      desc: "Specializes in single-visit root canal treatments, complex implant placements, and aesthetic smile designs. Committed to bringing the latest international technologies to Mehsana.",
      initials: "SP"
    },
    {
      name: "Dr. Rohit Patel",
      role: "BDS - General & Restorative Dentist",
      desc: "Expert in restorative dentistry, ceramic crowns, bridges, and pediatric dental care. Has been the cornerstone of the clinic's patient relations and general practice since 2012.",
      initials: "RP"
    },
    {
      name: "Dr. Hetal Patel",
      role: "BDS - Clinical Sterilisation & Management",
      desc: "Leads our state-of-the-art sterilization department. Oversees patient satisfaction, quality control, and clinical operations to ensure a sterile, stress-free visit.",
      initials: "HP"
    },
    {
      name: "Dr. Simmi Patel",
      role: "RCT Specialist & Associate Dentist",
      desc: "Specialist in endodontics and dental imaging. Expert in pain-free fillings, extractions, and diagnostic assessments for wisdom tooth management.",
      initials: "SP"
    }
  ];

  const values = [
    {
      title: "Patient Comfort First",
      desc: "We understand dental anxiety. Our procedures are designed to be as gentle, fast, and pain-free as possible, keeping you relaxed throughout your visit."
    },
    {
      title: "Advanced Sterilisation",
      desc: "We use autoclave sterilization, disposable dental kits, and strict hygiene protocols that meet CDC guidelines to ensure 100% safety for every patient."
    },
    {
      title: "Honest & Transparent Care",
      desc: "We believe in clear communication. You will be fully briefed on diagnosis options, treatment durations, and exact costs before any procedure starts."
    }
  ];

  return (
    <div className="py-16 space-y-24">
      {/* Banner / Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
          Our Story
        </span>
        <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
          About Savita Dental Care
        </h1>
        <p className="text-slate-600 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
          Founded in 2012 by Dr. Suhag Patel and Dr. Rohit Patel, Savita Dental Care has grown into one of Mehsana’s premier multispeciality dental hubs. We are committed to rendering top-notch treatments with absolute transparency and unmatched medical excellence.
        </p>
      </section>

      {/* Grid of Values and History */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="bg-brand-50 text-brand-700 text-xs font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-flex items-center space-x-1 border border-brand-100">
            <Sparkles className="w-3 h-3" />
            <span>Clinic Philosophy</span>
          </span>
          <h2 className="font-heading font-extrabold text-3xl text-slate-900">
            Providing Healthier Smiles Through Integrity & Advanced Science
          </h2>
          <p className="text-slate-600 leading-relaxed">
            At Savita Dental Care, we do not believe in quick-fix solutions. We perform comprehensive oral health reviews, finding the root cause of symptoms and educating patients about oral hygiene.
          </p>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 font-medium">Digital X-Ray & Intra-oral camera diagnostics</span>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 font-medium">Equipped with state-of-the-art dental chairs and tools</span>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 font-medium">Empathetic treatment plans adapted for kids and seniors</span>
            </div>
          </div>
        </div>

        {/* Values Block */}
        <div className="lg:col-span-6 space-y-6">
          {values.map((val, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-teal-50/50 shadow-sm hover:shadow-md transition-all">
              <h3 className="font-heading font-bold text-lg text-brand-900 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-500" />
                <span>{val.title}</span>
              </h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed pl-4">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Doctors */}
      <section className="bg-slate-100/50 py-20 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
              Medical Panel
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
              Meet Our Specialist Dentists
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Our multidisciplinary team collaborates to provide seamless dental operations, specializing in endodontics, orthodontics, oral implants, and general hygiene.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doc, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Doctor Profile Pic Placeholder using initials inside high-design circle */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-secondary-500 flex items-center justify-center text-white font-heading font-black text-2xl shadow-lg shadow-brand-500/20 mb-6">
                    {doc.initials}
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900">
                    {doc.name}
                  </h3>
                  <span className="text-brand-600 text-xs font-semibold uppercase tracking-wider block mt-1 mb-4">
                    {doc.role}
                  </span>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {doc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
