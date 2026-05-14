"use client";

import SectionWrapper from "./SectionWrapper";
import { Target, Lightbulb, Brain, Cpu, AlertTriangle } from "lucide-react";

const ITEMS = [
  { icon: Target, text: "Ideas que resuelvan un problema real para jóvenes en México." },
  { icon: Lightbulb, text: "Propuestas simples de entender y realistas de ejecutar." },
  { icon: Brain, text: "Un razonamiento claro: problema, usuario, solución, ejecución y medición." },
  { icon: Cpu, text: "Uso inteligente de tecnología, datos, producto y canales digitales." },
  { icon: AlertTriangle, text: "Pensamiento crítico: qué puede salir mal y cómo reducir esos riesgos." },
];

export default function LoBuscamos() {
  return (
    <SectionWrapper className="bg-black py-24">
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Lo que buscamos
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-14 leading-tight">
          El perfil de la propuesta ganadora
        </h2>

        <div className="space-y-4">
          {ITEMS.map(({ icon: Icon, text }, i) => (
            <div
              key={i}
              className="flex items-start gap-5 p-6 rounded-2xl border border-white/8 bg-white/2 hover:border-[#0666EB]/25 hover:bg-white/4 transition-all duration-300 group"
            >
              <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-[#0666EB]/12 flex items-center justify-center group-hover:bg-[#0666EB]/20 transition-colors">
                <Icon size={20} strokeWidth={1.8} className="text-[#0666EB]" />
              </div>
              <p className="text-white/75 text-lg leading-relaxed pt-1.5">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
