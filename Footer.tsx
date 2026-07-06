import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold">ApexDental</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Premium luxury dental care providing modern, comfortable, and painless treatments.
          </p>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">Clinic Hours</h4>
          <ul className="text-sm space-y-2">
            <li>Mon - Fri: 9:00 AM - 7:00 PM</li>
            <li>Saturday: 10:00 AM - 4:00 PM</li>
            <li className="text-teal-400 font-medium">Sunday: Emergency Only</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wider uppercase">Contact</h4>
          <p className="text-sm text-slate-400">100 Luxury Health Blvd, Beverly Hills, CA</p>
          <p className="text-sm text-white font-semibold mt-2">+1 (555) 234-5678</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ApexDental Clinic. All rights reserved.
      </div>
    </footer>
  );
}