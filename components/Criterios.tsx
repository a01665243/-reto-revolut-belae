"use client";

import SectionWrapper from "./SectionWrapper";

const CRITERIOS = [
  { label: "Claridad del problema", peso: 20, desc: "Qué tan bien el equipo identifica y delimita el problema, y qué tan claro tiene al usuario objetivo." },
  { label: "Calidad de la solución", peso: 25, desc: "Qué tan clara, relevante y diferenciada es la propuesta planteada por el equipo." },
  { label: "Impacto potencial para Revolut", peso: 25, desc: "Qué tanto podría ayudar la idea a Revolut a crecer, mejorar su producto o activar usuarios en México." },
  { label: "Viabilidad de ejecución", peso: 15, desc: "Qué tan realista es ejecutar la propuesta en la práctica, con recursos razonables y dentro de un plazo sensato." },
  { label: "Calidad de la presentación", peso: 15, desc: "Qué tan bien está estructurada, explicada y defendida la propuesta." },
];

export default function Criterios() {
  return (
    <SectionWrapper className="bg-[#F7F7F7] py-24">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Criterios de evaluación
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-14 leading-tight">
          Así se calificará tu propuesta
        </h2>

        <div className="space-y-5">
          {CRITERIOS.map(({ label, peso, desc }) => (
            <div key={label} className="bg-white rounded-2xl p-6 border border-black/5">
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <p className="font-bold text-black text-base mb-1">{label}</p>
                  <p className="text-black/55 text-sm leading-relaxed">{desc}</p>
                </div>
                <span className="flex-shrink-0 text-2xl font-black text-[#0666EB]">{peso}%</span>
              </div>
              {/* Progress bar */}
              <div className="h-1.5 bg-black/8 rounded-full overflow-hidden mt-4">
                <div
                  className="h-full rounded-full bg-[#0666EB] transition-all duration-700"
                  style={{ width: `${peso * 4}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
