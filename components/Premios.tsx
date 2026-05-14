"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight, Star, Trophy } from "lucide-react";

export default function Premios() {
  return (
    <SectionWrapper id="premios" className="bg-black py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Premios
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-14 leading-tight">
          El reconocimiento que mereces
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Tres finalistas */}
          <div className="rounded-3xl border border-white/12 p-8 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-white/8 flex items-center justify-center mb-6">
              <Star size={22} strokeWidth={1.8} className="text-white" />
            </div>
            <p className="text-xs font-bold tracking-widest uppercase text-white/40 mb-3">
              Los tres equipos finalistas
            </p>
            <h3 className="font-black text-white text-2xl mb-5 leading-tight">
              Presenta ante los líderes de Revolut
            </h3>
            <ul className="space-y-3 mt-auto">
              <li className="flex items-start gap-3 text-white/65 leading-relaxed">
                <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-white/40" />
                Invitación a las <strong className="text-white">oficinas de Revolut México</strong> para presentar tu proyecto ante líderes senior de la compañía.
              </li>
            </ul>
          </div>

          {/* Ganador */}
          <div
            className="rounded-3xl p-8 flex flex-col relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #0666EB 0%, #0340a0 100%)",
            }}
          >
            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-16 translate-x-16" />
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-6 relative z-10">
              <Trophy size={22} strokeWidth={1.8} className="text-white" />
            </div>
            <p className="text-xs font-bold tracking-widest uppercase text-white/60 mb-3 relative z-10">
              Equipo ganador
            </p>
            <h3 className="font-black text-white text-2xl mb-5 leading-tight relative z-10">
              Networking + carta del CEO
            </h3>
            <ul className="space-y-4 mt-auto relative z-10">
              <li className="flex items-start gap-3 text-white/80 leading-relaxed">
                <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-white" />
                Sesión de <strong className="text-white">networking con el equipo de Revolut México</strong>.
              </li>
              <li className="flex items-start gap-3 text-white/80 leading-relaxed">
                <span className="mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-white" />
                <strong className="text-white">Carta de recomendación firmada por el CEO de Revolut México</strong> para cada integrante del equipo ganador. Puede usarse como respaldo profesional en futuros procesos de reclutamiento en Revolut.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <a
            href="#registro"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0666EB] text-white font-bold text-base hover:bg-[#0452c2] hover:scale-105 transition-all duration-200 shadow-lg shadow-[#0666EB]/25"
          >
            Registrar mi equipo
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
