"use client";

import SectionWrapper from "./SectionWrapper";
import { Building2, Layers, Users, Clock, Timer, Trophy } from "lucide-react";

const CARDS = [
  { icon: Building2, label: "Empresa", value: "Revolut" },
  { icon: Layers, label: "Industria", value: "Banca digital" },
  { icon: Users, label: "Modalidad", value: "Equipos de 3 a 5 estudiantes" },
  { icon: Clock, label: "Entrega", value: "Presentación ejecutiva de máx. 8 min" },
  { icon: Timer, label: "Duración", value: "3 semanas aprox." },
  { icon: Trophy, label: "Premio", value: "Pitch en oficinas Revolut ante el CEO" },
];

export default function Briefing() {
  return (
    <SectionWrapper id="briefing" className="bg-[#F7F7F7] py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Briefing ejecutivo
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-14 leading-tight">
          Todo lo que necesitas<br className="hidden md:block" /> saber
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CARDS.map(({ icon: Icon, label, value }, i) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-6 border border-black/5 hover:border-[#0666EB]/20 hover:shadow-lg transition-all duration-300 group"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-[#0666EB]/8 flex items-center justify-center mb-4 group-hover:bg-[#0666EB]/15 transition-colors">
                <Icon size={20} strokeWidth={1.8} className="text-[#0666EB]" />
              </div>
              <p className="text-xs font-bold tracking-widest uppercase text-black/40 mb-2">{label}</p>
              <p className="text-black font-bold text-base leading-tight">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
