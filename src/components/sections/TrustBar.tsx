import { ShieldCheck, Clock, Lock, Star, Users } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "FTA Registered" },
  { icon: Clock, label: "10-Min Setup" },
  { icon: Lock, label: "No Hidden Fees" },
  { icon: Star, label: "4.9/5 Rating" },
  { icon: Users, label: "500+ Clients" },
];

export default function TrustBar() {
  return (
    <div className="bg-[#F8FAFC] border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8">
          {items.map((item, i) => (
            <div key={item.label} className="flex items-center gap-2">
              {i > 0 && (
                <span className="hidden sm:block w-px h-4 bg-slate-200 -ml-4 sm:-ml-4" />
              )}
              <item.icon className="w-4 h-4 text-[#0D9488]" />
              <span className="text-sm font-medium text-[#475569]">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
