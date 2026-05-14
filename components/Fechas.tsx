"use client";

import SectionWrapper from "./SectionWrapper";

const FECHAS = [
  {
    date: "Vie 15 mayo",
    title: "Lanzamiento",
    desc: "Apertura de la convocatoria y del registro vía QR/link oficial.",
  },
  {
    date: "Vie 22 mayo",
    title: "Cierre de registro",
    desc: "Fecha límite para registrar a tu equipo.",
  },
  {
    date: "25–29 mayo",
    title: "Construcción + Mentoría 1",
    desc: "Periodo de trabajo en la propuesta y primera mentoría con profesores.",
  },
  {
    date: "1–4 junio",
    title: "Mentoría 2 + Cierre",
    desc: "Segunda mentoría con profesores y finalización de propuestas.",
  },
  {
    date: "Vie 5 junio",
    title: "Final en campus",
    desc: "Presentación de propuestas y selección de los tres equipos finalistas.",
  },
  {
    date: "8–10 junio",
    title: "Final en Revolut",
    desc: "Los tres finalistas presentan en oficinas de Revolut México ante directivos y el CEO. Anuncio del equipo ganador.",
    highlight: true,
  },
];

export default function Fechas() {
  return (
    <SectionWrapper id="fechas" className="bg-[#F7F7F7] py-24">
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Fechas clave
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-black mb-14 leading-tight">
          El calendario del reto
        </h2>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Line */}
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-black/10" />

            <div className="grid grid-cols-6 gap-4">
              {FECHAS.map(({ date, title, desc, highlight }) => (
                <div key={date} className="flex flex-col pt-10 relative">
                  {/* Dot */}
                  <div
                    className={`absolute top-3 left-0 w-4 h-4 rounded-full border-2 -translate-y-1/2 ${
                      highlight
                        ? "bg-[#0666EB] border-[#0666EB]"
                        : "bg-white border-black/25"
                    }`}
                  />
                  <p
                    className={`text-xs font-black mb-2 ${
                      highlight ? "text-[#0666EB]" : "text-black/40"
                    }`}
                  >
                    {date}
                  </p>
                  <p className="font-bold text-black text-sm mb-1">{title}</p>
                  <p className="text-black/50 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-0">
          {FECHAS.map(({ date, title, desc, highlight }, i) => (
            <div key={date} className="flex gap-5 pb-8 relative">
              {i < FECHAS.length - 1 && (
                <div className="absolute left-4 top-8 bottom-0 w-px bg-black/10" />
              )}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                  highlight ? "bg-[#0666EB]" : "bg-white border-2 border-black/15"
                }`}
              >
                <span className={`text-xs font-black ${highlight ? "text-white" : "text-black/30"}`}>
                  {i + 1}
                </span>
              </div>
              <div>
                <p className={`text-xs font-bold mb-0.5 ${highlight ? "text-[#0666EB]" : "text-black/40"}`}>
                  {date}
                </p>
                <p className="font-bold text-black mb-1">{title}</p>
                <p className="text-black/55 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
