"use client";

import SectionWrapper from "./SectionWrapper";
import { CheckCircle } from "lucide-react";

const REGLAS = [
  "Todos los participantes deberán ser usuarios de Revolut e incluir su RevTag al registrarse.",
  "Las entregas serán revisadas como propuestas académicas/profesionales.",
  "La participación en el reto no implica acceso automático a internships, entrevistas o procesos de reclutamiento.",
];

export default function ReglasBásicas() {
  return (
    <SectionWrapper className="bg-[#F7F7F7] py-20">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Reglas básicas
        </p>
        <h2 className="text-3xl md:text-4xl font-black text-black mb-10">
          Para que todo quede claro
        </h2>
        <div className="space-y-4">
          {REGLAS.map((r, i) => (
            <div key={i} className="flex items-start gap-4 bg-white p-5 rounded-2xl border border-black/5">
              <CheckCircle size={20} strokeWidth={2} className="text-[#0666EB] flex-shrink-0 mt-0.5" />
              <p className="text-black/70 leading-relaxed">{r}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
