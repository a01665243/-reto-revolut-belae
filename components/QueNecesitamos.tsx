"use client";

import SectionWrapper from "./SectionWrapper";

const BLOQUES = [
  {
    label: "Problema y usuario",
    content: "Qué problema están resolviendo y para quién.",
  },
  {
    label: "Solución",
    content: "Qué proponen y por qué resolvería el problema.",
  },
  {
    label: "Por qué Revolut",
    content: "Por qué Revolut está bien posicionado para ejecutar esta idea.",
  },
  {
    label: "Ejecución",
    content: "Cómo lo lanzarían, qué canales usarían y cuáles serían los primeros pasos.",
  },
  {
    label: "Métricas y riesgos",
    content: "Cómo medirían éxito, qué podría salir mal y cómo lo reducirían.",
  },
];

export default function QueNecesitamos() {
  return (
    <SectionWrapper className="bg-black py-24">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Qué necesitamos de cada equipo
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
          La presentación ejecutiva
        </h2>
        <p className="text-white/55 mb-12 leading-relaxed">
          Cada equipo deberá entregar una presentación ejecutiva de <strong className="text-white">máximo 8 minutos</strong> que exponga su propuesta de manera clara, accionable y fácil de evaluar. Debe cubrir, como mínimo, los siguientes puntos:
        </p>

        <div className="space-y-3">
          {BLOQUES.map(({ label, content }, i) => (
            <div
              key={label}
              className="flex items-start gap-5 p-6 rounded-2xl border border-white/8 bg-white/2 hover:border-[#0666EB]/20 transition-all duration-200"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#0666EB] flex items-center justify-center">
                <span className="text-white text-xs font-black">{i + 1}</span>
              </div>
              <div>
                <p className="font-bold text-white mb-1">{label}</p>
                <p className="text-white/55 text-sm leading-relaxed">{content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-2xl border border-white/8 bg-white/3 text-white/50 text-sm leading-relaxed">
          <strong className="text-white">Formato de participación:</strong> Equipos de 3 a 5 estudiantes · Los tres frentes como un solo proyecto · Presentación de máx. 8 min · Todos deben ser usuarios de Revolut · Propuesta original.
        </div>
      </div>
    </SectionWrapper>
  );
}
