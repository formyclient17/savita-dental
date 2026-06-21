'use client';

import { useState } from 'react';
import {
  Calendar, User, Phone, Mail, FileText,
  CheckCircle2, Clock, Sparkles, X, PartyPopper
} from 'lucide-react';
import Link from 'next/link';

export default function Book() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    doctor: 'Dr. Rohit Patel',
    symptoms: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [appointmentDetails, setAppointmentDetails] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM"
  ];

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9]{10,12}$/.test(form.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!form.date) newErrors.date = 'Appointment date is required';
    if (!form.time) newErrors.time = 'Time slot is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (response.ok) {
        setAppointmentDetails(data);
        setShowSuccessModal(true);
      } else {
        setErrorMessage(data.error || 'Something went wrong, please try again.');
      }
    } catch (err) {
      setErrorMessage('Failed to connect to the server. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    setSubmitted(true);
  };

  // If already dismissed the modal, show the receipt page
  if (submitted && appointmentDetails) {
    return (
      <div className="py-20 max-w-xl mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 border border-brand-100 shadow-xl text-center space-y-6">
          <div className="mx-auto bg-brand-50 w-20 h-20 rounded-full flex items-center justify-center shadow-lg shadow-brand-500/10">
            <CheckCircle2 className="w-10 h-10 text-brand-600" />
          </div>
          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-3xl text-brand-900">
              Appointment Requested!
            </h1>
            <p className="text-slate-600 text-sm">
              Our receptionist will call you shortly to confirm your selected time slot.
            </p>
          </div>
          <div className="bg-brand-50/60 border border-brand-100 p-6 rounded-2xl text-left space-y-3.5 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Reference ID</span>
              <span className="font-semibold font-mono text-brand-800">{appointmentDetails.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Patient</span>
              <span className="font-semibold text-slate-800">{appointmentDetails.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Doctor</span>
              <span className="font-semibold text-brand-700">{appointmentDetails.doctor}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Slot</span>
              <span className="font-semibold text-slate-800">
                {appointmentDetails.date} · {appointmentDetails.time}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Status</span>
              <span className="font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-0.5 rounded-full text-xs uppercase tracking-wider">
                Pending Confirmation
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/" className="bg-neutral-100 hover:bg-neutral-200 text-slate-700 font-semibold px-6 py-3 rounded-xl text-sm transition-all text-center">
              Back to Home
            </Link>
            <button
              onClick={() => { setSubmitted(false); setAppointmentDetails(null); setForm({ name:'', phone:'', email:'', date:'', time:'', doctor:'Dr. Rohit Patel', symptoms:'' }); }}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all cursor-pointer"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

      {/* ===== Themed Success Modal ===== */}
      {showSuccessModal && appointmentDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/70 backdrop-blur-md">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-brand-100 animate-in fade-in zoom-in-95 duration-300">

            {/* Teal gradient header strip */}
            <div className="h-2 w-full bg-gradient-to-r from-brand-600 via-secondary-500 to-brand-500" />

            <div className="p-8 space-y-6">
              {/* Icon + Title */}
              <div className="text-center space-y-4">
                {/* Glow ring around icon */}
                <div className="relative inline-flex items-center justify-center">
                  <div className="absolute w-24 h-24 rounded-full bg-brand-100/80 animate-ping opacity-30" />
                  <div className="relative bg-gradient-to-br from-brand-500 to-secondary-500 w-20 h-20 rounded-full flex items-center justify-center shadow-xl shadow-brand-500/30">
                    <CheckCircle2 className="w-10 h-10 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="space-y-2 pt-2">
                  <h2 className="font-heading font-bold text-2xl text-brand-900 tracking-tight">
                    Booking Confirmed!
                  </h2>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
                    Your appointment has been successfully booked. Our team will contact you as soon as possible to confirm your slot.
                  </p>
                </div>
              </div>

              {/* Details card */}
              <div className="bg-brand-50 border border-brand-100 rounded-2xl p-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-brand-400" />
                    <span>Patient</span>
                  </span>
                  <span className="font-semibold text-brand-900">{appointmentDetails.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-brand-400" />
                    <span>Doctor</span>
                  </span>
                  <span className="font-semibold text-brand-700">{appointmentDetails.doctor}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand-400" />
                    <span>Date & Time</span>
                  </span>
                  <span className="font-semibold text-slate-800">
                    {appointmentDetails.date} · {appointmentDetails.time}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-brand-400" />
                    <span>Status</span>
                  </span>
                  <span className="font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full text-xs uppercase tracking-wider">
                    Pending
                  </span>
                </div>
                <div className="pt-1 border-t border-brand-100 flex items-center justify-between">
                  <span className="text-slate-400 text-xs">Reference ID</span>
                  <span className="text-xs font-mono text-brand-600">{appointmentDetails.id}</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={handleModalClose}
                className="w-full bg-gradient-to-r from-brand-600 to-secondary-600 hover:from-brand-700 hover:to-secondary-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-brand-500/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Got it, Thank You!</span>
              </button>

              <div className="text-center">
                <Link href="/" className="text-xs text-slate-400 hover:text-brand-600 transition-colors underline underline-offset-2">
                  Return to Home Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Page Title */}
      <div className="text-center space-y-4">
        <span className="text-brand-600 font-bold text-sm tracking-wider uppercase block">
          Schedule
        </span>
        <h1 className="font-heading font-extrabold text-4xl text-brand-900 tracking-tight">
          Book a Dental Appointment
        </h1>
        <p className="text-slate-500 max-w-xl mx-auto text-sm sm:text-base">
          Fill out the form below. Our clinic receptionist will contact you to verify and confirm your appointment slot.
        </p>
      </div>

      {/* Error Banner */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-2xl flex items-start space-x-3 text-sm">
          <X className="w-5 h-5 shrink-0 text-red-500 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Booking Form Card */}
      <div className="bg-white rounded-3xl border border-brand-100 shadow-xl overflow-hidden">
        {/* Top accent bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-brand-600 via-secondary-500 to-brand-400" />

        <form onSubmit={handleSubmit} className="p-8 sm:p-12 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Full Name */}
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <User className="w-4 h-4 text-brand-500" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Rajesh Shah"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${errors.name ? 'border-red-400 bg-red-50/20' : 'border-neutral-200 focus:border-brand-500'}`}
              />
              {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <Phone className="w-4 h-4 text-brand-500" />
                <span>Phone Number *</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 9876543210"
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${errors.phone ? 'border-red-400 bg-red-50/20' : 'border-neutral-200 focus:border-brand-500'}`}
              />
              {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <Mail className="w-4 h-4 text-brand-500" />
                <span>Email Address <span className="font-normal text-slate-400">(Optional)</span></span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 focus:outline-none text-sm transition-all"
              />
            </div>

            {/* Doctor */}
            <div className="space-y-2">
              <label htmlFor="doctor" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <User className="w-4 h-4 text-brand-500" />
                <span>Preferred Specialist</span>
              </label>
              <select
                id="doctor"
                name="doctor"
                value={form.doctor}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 focus:outline-none text-sm bg-white transition-all"
              >
                <option value="Dr. Suhag Patel">Dr. Suhag Patel (Implants &amp; RCT)</option>
                <option value="Dr. Rohit Patel">Dr. Rohit Patel (General Dentist)</option>
                <option value="Dr. Hetal Patel">Dr. Hetal Patel (Sterilisation)</option>
                <option value="Dr. Simmi Patel">Dr. Simmi Patel (RCT Specialist)</option>
              </select>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-brand-500" />
                <span>Preferred Date *</span>
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${errors.date ? 'border-red-400 bg-red-50/20' : 'border-neutral-200 focus:border-brand-500'}`}
              />
              {errors.date && <p className="text-xs text-red-500 font-medium">{errors.date}</p>}
            </div>

            {/* Time */}
            <div className="space-y-2">
              <label htmlFor="time" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-brand-500" />
                <span>Preferred Time Slot *</span>
              </label>
              <select
                id="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border text-sm transition-all bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${errors.time ? 'border-red-400 bg-red-50/20' : 'border-neutral-200 focus:border-brand-500'}`}
              >
                <option value="">-- Select Time Slot --</option>
                <option disabled className="font-bold text-slate-400">── Morning Session ──</option>
                {timeSlots.slice(0, 8).map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
                <option disabled className="font-bold text-slate-400">── Evening Session ──</option>
                {timeSlots.slice(8).map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
              {errors.time && <p className="text-xs text-red-500 font-medium">{errors.time}</p>}
            </div>
          </div>

          {/* Symptoms */}
          <div className="space-y-2">
            <label htmlFor="symptoms" className="text-sm font-semibold text-slate-700 flex items-center space-x-1.5">
              <FileText className="w-4 h-4 text-brand-500" />
              <span>Describe Your Symptoms / Dental Concerns</span>
            </label>
            <textarea
              id="symptoms"
              name="symptoms"
              value={form.symptoms}
              onChange={handleChange}
              rows={4}
              placeholder="e.g. Toothache when drinking cold water, routine checkup, braces consultation..."
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 focus:outline-none text-sm transition-all resize-none"
            />
          </div>

          {/* Info note */}
          <p className="text-xs text-slate-400 bg-brand-50 border border-brand-100 px-4 py-3 rounded-xl">
            📞 &nbsp;After submitting, our receptionist will call you to <strong>confirm your appointment slot</strong> within working hours.
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            id="submit-appointment-btn"
            disabled={loading}
            className="w-full bg-gradient-to-r from-brand-600 to-secondary-600 hover:from-brand-700 hover:to-secondary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center space-x-2 text-base cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Submit Appointment Request</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
