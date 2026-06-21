import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  CheckCircle,
  Award,
  Users,
  Clock,
  MapPin,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Activity
} from "lucide-react";

export default function Home() {
  const highlights = [
    {
      icon: <Award className="w-8 h-8 text-brand-600" />,
      title: "14+ Years of Expert Care",
      desc: "Delivering exceptional, specialized dental treatments in Mehsana since 2012."
    },
    {
      icon: <Users className="w-8 h-8 text-brand-600" />,
      title: "15,000+ Happy Smiles",
      desc: "Trusted by families across Gujarat for comprehensive and compassionate care."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-600" />,
      title: "Ultra-Sterile Environment",
      desc: "Strict adherence to international hygiene and disinfection protocols."
    }
  ];

  const servicesTeaser = [
    {
      id: "rct",
      title: "Root Canal Treatment",
      desc: "State-of-the-art single sitting pain-free root canals.",
      tag: "Specialty"
    },
    {
      id: "implants",
      title: "Dental Implants",
      desc: "Permanent and natural-looking tooth replacement solutions.",
      tag: "Advanced"
    },
    {
      id: "braces",
      title: "Braces & Aligners",
      desc: "Get the perfect smile with metal, ceramic or invisible aligners.",
      tag: "Orthodontics"
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-500 via-slate-600 to-brand-700 text-white overflow-hidden py-24 md:py-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 opacity-25 mix-blend-overlay">
          <Image
            src="/images/dental_hero.png"
            alt="Savita Dental Clinic Lobby"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/60 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-8">
            <span className="inline-flex items-center space-x-2 bg-brand-500/20 text-brand-300 font-semibold px-4 py-1.5 rounded-full text-sm border border-brand-500/30">
              <Sparkles className="w-4 h-4" />
              <span>Modern Dentistry, Trusted Care</span>
            </span>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-tight">
              A Healthier Smile, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-secondary-500">
                A Happier You
              </span>
            </h1>

            <p className="text-lg text-slate-300 leading-relaxed max-w-lg">
              Welcome to Savita Dental Care, where advanced dental technology meets personalized patient comfort. Get pain-free root canals, premium implants, and cosmetic treatments from leading specialists.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/book"
                className="inline-flex justify-center items-center space-x-2 bg-gradient-to-r from-brand-600 to-secondary-600 hover:from-brand-700 hover:to-secondary-700 text-white font-bold px-8 py-4 rounded-2xl shadow-lg shadow-brand-500/20 active:scale-98 transition-all duration-300"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Free Consultation</span>
              </Link>

              <Link
                href="/services"
                className="inline-flex justify-center items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-2xl border border-slate-700 transition-all"
              >
                <span>Explore Services</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl border border-teal-50 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-300 flex flex-col items-start space-y-4"
            >
              <div className="bg-brand-50 p-4 rounded-2xl">
                {item.icon}
              </div>
              <h3 className="font-heading font-bold text-xl text-slate-900">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Showcase */}
      <section className="bg-slate-100/50 py-20 border-y border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
              What We Do
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
              Complete Dental Solutions for Your Family
            </h2>
            <p className="text-slate-600">
              We offer a full spectrum of dental treatments using state-of-the-art diagnostic tools, ensuring precise and customized outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesTeaser.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {service.tag}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-slate-900 mt-4 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center text-brand-600 font-semibold hover:text-brand-700 group text-sm"
                >
                  <span>Learn more</span>
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold px-6 py-3 rounded-xl transition-all"
            >
              <span>View All Services</span>
              <Activity className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Info & Map Integration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-teal-50 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Info Details */}
          <div className="p-8 sm:p-12 lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-brand-900 to-brand-950 text-white">
            <div className="space-y-6">
              <h2 className="font-heading font-extrabold text-3xl">
                Visit Our Clinic
              </h2>
              <p className="text-brand-200 text-sm leading-relaxed">
                Located on Radhanpur Road, Mehsana, our clinic is easily accessible with ample parking. Use the map to get direct navigation directions.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-brand-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Address</h4>
                    <p className="text-sm text-brand-200 mt-1">
                      13, Sundarya Square, Opposite Saikrishna Hospital, Near Perfect Plaza, Radhanpur Road, Mehsana - 384002
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-brand-400 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Timings</h4>
                    <p className="text-sm text-brand-200 mt-1">
                      Mon – Sat: 09:00 AM – 01:00 PM & 04:00 PM – 08:00 PM<br />
                      Sunday: Closed (Emergencies Only)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-brand-800 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="https://maps.app.goo.gl/GEQBg1e69oX1tWdM8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center space-x-2 bg-white text-brand-950 font-bold px-6 py-3.5 rounded-xl hover:bg-brand-50 transition-colors"
              >
                <MapPin className="w-4 h-4 text-brand-600" />
                <span>Open in Google Maps</span>
              </Link>
            </div>
          </div>

          {/* Embedded Map */}
          <div className="lg:col-span-7 h-96 lg:h-auto min-h-[400px] relative bg-slate-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1827.94900711178!2d72.37172052969294!3d23.607990271336668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395c4233dd886bf9%3A0x4d270d136641a0c7!2sSavita%20Dental%20Clinic%20and%20Implant%20centre.!5e0!3m2!1sen!2sin!4v1781936440233!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            ></iframe>

          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-brand-600 to-secondary-600 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-xl">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl max-w-2xl mx-auto">
            Ready to Experience World-Class Dental Care?
          </h2>
          <p className="text-brand-100 max-w-md mx-auto text-sm sm:text-base">
            Book an appointment online in under 2 minutes. We will get back to you immediately to confirm your time slot.
          </p>
          <div className="pt-4">
            <Link
              href="/book"
              className="inline-flex justify-center items-center space-x-2 bg-white text-brand-700 hover:bg-slate-50 font-bold px-8 py-4 rounded-xl shadow-lg active:scale-95 transition-all"
            >
              <Calendar className="w-5 h-5 text-brand-600" />
              <span>Schedule Your Appointment Now</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
