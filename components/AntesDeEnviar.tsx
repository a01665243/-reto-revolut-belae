"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight } from "lucide-react";

const PREGUNTAS = [
  {
    n: "01",
    q: "¿Qué problema real estamos resolviendo?",
  },
  {
    n: "02",
    q: "¿Por qué nuestra solución podría funcionar?",
  },
  {
    n: "03",
    q: "¿Cómo sabríamos si fue exitosa?",
  },
];

export default function AntesDeEnviar() {
  return (
    <SectionWrapper className="bg-black py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Antes de enviar tu propuesta
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-14 leading-tight">
          Tres preguntas de control
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {PREGUNTAS.map(({ n, q }) => (
            <div
              key={n}
              className="p-8 rounded-3xl border border-white/10 bg-white/2 hover:border-[#0666EB]/30 hover:bg-white/4 transition-all duration-300"
            >
              <p className="text-[#0666EB] font-black text-5xl mb-6 leading-none">{n}</p>
              <p className="text-white text-lg font-semibold leading-snug">{q}</p>
            </div>
          ))}
        </div>

        <p className="text-white/40 mt-10 text-sm">
          Si puedes responder las tres con claridad, tu propuesta está lista.
        </p>

        <div className="mt-8">
          <a
            href="#registro"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#0666EB] text-white font-bold text-base hover:bg-[#0452c2] hover:scale-105 transition-all duration-200"
          >
            Registrar mi equipo
            <ArrowRight size={16} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
