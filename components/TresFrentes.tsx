"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight, TrendingUp, Cpu, Megaphone } from "lucide-react";

const FRENTES = [
  {
    icon: TrendingUp,
    n: "Frente 1",
    title: "Estrategia de crecimiento",
    goal: "Diseñar un plan para adquirir, activar y retener usuarios jóvenes en México.",
    bullets: [
      "Definir el segmento objetivo: estudiantes que reciben apoyo familiar, que trabajan, que viajan, que viven fuera de casa, etc.",
      "Identificar un problema financiero claro: controlar gastos, dividir cuentas, ahorrar, pagar, recibir dinero.",
      "Proponer un plan de llegada a mercado: embajadores, referidos, grupos estudiantiles, comunidades, eventos, contenido o alianzas.",
      "Definir métricas: registros, cuentas activas, primera transacción, referidos, retención o uso recurrente.",
    ],
  },
  {
    icon: Cpu,
    n: "Frente 2",
    title: "Producto e inteligencia artificial",
    goal: "Proponer una nueva funcionalidad o mejora de producto para que Revolut sea más útil para estudiantes y jóvenes profesionales en México.",
    bullets: [
      "Ejemplos: coach financiero con IA, herramienta para dividir gastos, metas de ahorro, alertas inteligentes de gasto o experiencia para primer sueldo.",
      "La propuesta debe explicar el problema del usuario, la solución, cómo funcionaría en la app y cómo se mediría el éxito.",
      "No se necesita un diseño profesional. Un flujo simple, wireframe o mockup básico es suficiente.",
    ],
  },
  {
    icon: Megaphone,
    n: "Frente 3",
    title: "Activación digital en campus",
    goal: "Diseñar una estrategia para activar Revolut dentro del ecosistema del Tec usando canales digitales y medición clara.",
    bullets: [
      "Pensar en canales: pantallas del campus, asociaciones estudiantiles, grupos de WhatsApp, embajadores, eventos, clases o redes sociales.",
      "La activación debe usar el QR/link oficial para que Revolut pueda medir escaneos, registros, descargas y uso.",
      "Proponer un incentivo claro y medible: ranking por equipos, referidos, sesiones con líderes de Revolut o retos de participación.",
      "Definir métricas: escaneos, clicks, registros, descargas, cuentas activas, primera transacción o referidos.",
    ],
  },
];

export default function TresFrentes() {
  return (
    <SectionWrapper id="frentes" className="bg-black py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Los tres frentes
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-14 leading-tight">
          Qué deberá cubrir tu propuesta
        </h2>

        <div className="space-y-6">
          {FRENTES.map(({ icon: Icon, n, title, goal, bullets }) => (
            <div
              key={n}
              className="rounded-3xl border border-white/8 overflow-hidden hover:border-[#0666EB]/25 transition-all duration-300"
            >
              <div className="p-8 md:p-10">
                <div className="flex items-start gap-5 mb-6">
                  <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#0666EB]/15 flex items-center justify-center">
                    <Icon size={22} strokeWidth={1.8} className="text-[#0666EB]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest uppercase text-[#0666EB] mb-1">{n}</p>
                    <h3 className="font-black text-white text-2xl">{title}</h3>
                  </div>
                </div>
                <p className="text-white/60 mb-6 leading-relaxed">
                  <span className="text-white font-semibold">Objetivo:</span> {goal}
                </p>
                <ul className="space-y-3">
                  {bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/55 text-sm leading-relaxed">
                      <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#0666EB]" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12">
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
