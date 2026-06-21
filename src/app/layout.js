import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { Phone, MapPin, Clock, ShieldCheck, Mail, Heart } from "lucide-react";
import { Analytics } from "@vercel/analytics/next"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: 'swap',
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: 'swap',
});

export const metadata = {
  title: "Savita Dental Care | Premium Dental Clinic Mehsana",
  description: "Experience premium dental care at Savita Dental Clinic, Radhanpur Road, Mehsana. Led by specialists Dr. Suhag Patel and Dr. Rohit Patel. Book your appointment online today.",
  keywords: "Savita Dental, Dental Clinic Mehsana, Dentist Mehsana, Root Canal Treatment, Dental Implants, Dr Suhag Patel, Dr Rohit Patel",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-brand-100 selection:text-brand-900">
        {/* Sticky Header */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Vercel Analytics */}
        <Analytics />

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* About Column */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="bg-brand-600 text-white p-2 rounded-xl">
                    <Heart className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="font-heading font-extrabold text-lg tracking-tight text-white block">
                      SAVITA DENTAL CARE
                    </span>
                    <span className="font-heading font-light text-xs tracking-widest text-slate-400 block -mt-1">
                      HAVE A HEALTHY ORAL HYGIENE
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Dedicated to providing state-of-the-art dental care since 2012. Our mission is to deliver healthy smiles through pain-free treatments and expert diagnostic procedures in Mehsana.
                </p>
              </div>

              {/* Contact/Location Column */}
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-white text-lg tracking-wide">
                  Contact & Location
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                    <span>
                      13, Sundarya Square, Opposite Saikrishna Hospital,<br />
                      Near Perfect Plaza, Radhanpur Road,<br />
                      Mehsana - 384002, Gujarat
                    </span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-brand-400" />
                    <a href="tel:+919825024803" className="hover:text-brand-300 transition-colors">
                      +91 98250 24803
                    </a>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-brand-400" />
                    <a href="mailto:info@savitadental.in" className="hover:text-brand-300 transition-colors">
                      info@savitadental.in
                    </a>
                  </li>
                </ul>
              </div>

              {/* Timings Column */}
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-white text-lg tracking-wide">
                  Clinic Hours
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-400">
                  <li className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-brand-400" />
                    <div>
                      <span className="text-white block font-medium">Monday – Saturday</span>
                      <span>09:00 AM – 01:00 PM</span>
                      <span className="mx-2 text-slate-600">|</span>
                      <span>04:00 PM – 08:00 PM</span>
                    </div>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-slate-600" />
                    <div>
                      <span className="text-slate-500 block font-medium">Sunday</span>
                      <span className="text-red-400">Closed (Emergency Only)</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
              <p>&copy; {new Date().getFullYear()} Savita Dental Care. All rights reserved.</p>
              
              <div className="flex items-center space-x-6 mt-4 sm:mt-0">
                <a
                  href="https://maps.app.goo.gl/GEQBg1e69oX1tWdM8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-400 flex items-center space-x-1.5 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Directions</span>
                </a>
                
                <Link
                  href="/admin"
                  className="hover:text-brand-400 flex items-center space-x-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Staff Portal</span>
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
