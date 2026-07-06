[7:44 pm, 05/07/2026] Mansi😇: "use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  const highlights = [
    { title: "Experienced Dentists", desc: "Top-tier Ivy League specialists.", icon: "👨‍⚕️" },
    { title: "Modern Equipment", desc: "Guided 3D-imaging & pain-free laser tools.", icon: "⚡" },
    { title: "Painless Treatment", desc: "Advanced dental sedation techniques.", icon: "🕊️" },
    { title: "Same-Day Bookings", desc: "Emergency slots reserved daily.", icon: "🕒" },
  ];

  return (
    <div className="relative w-full">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-5rem)] flex items-center px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 py-12">
        <motion.di…
[7:48 pm, 05/07/2026] Mansi😇: "use client";
import { servicesData } from "@/data/services";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Our Specialty Services</h2>
        <p className="text-slate-500">Premium procedures executed with elite clinical accuracy.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
          >
            <div>
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{service.description}</p>
              
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Benefits</h4>
                <ul className="space-y-1.5">
                  {service.benefits.map((b) => (
                    <li key={b} className="text-sm text-slate-700 flex items-center space-x-2">
                      <span className="text-teal-500 text-xs">✓</span> <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 items-center">
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase">Duration</p>
                <p className="text-sm font-semibold text-slate-800">{service.duration}</p>
              </div>
              <div className="text-right">
                <Link href="/book" className="inline-block bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-blue-600 transition-colors">
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}