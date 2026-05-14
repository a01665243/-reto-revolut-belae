"use client";

import SectionWrapper from "./SectionWrapper";
import { ArrowRight, ExternalLink, Smartphone, Globe, CreditCard, TrendingUp } from "lucide-react";

const FEATURES = [
  {
    icon: Smartphone,
    title: "Todo en una sola app",
    desc: "Gasta, ahorra, invierte, envía dinero al extranjero y opera en múltiples divisas.",
  },
  {
    icon: Globe,
    title: "Tipo de cambio competitivo",
    desc: "Transferencias internacionales ventajosas para quienes viajan, trabajan o estudian en el extranjero.",
  },
  {
    icon: TrendingUp,
    title: "Producto con lógica de software",
    desc: "Onboarding 100% digital, control total desde el teléfono, notificaciones inteligentes y análisis de gasto.",
  },
  {
    icon: CreditCard,
    title: "Cuenta gratis + planes premium",
    desc: "Modelo flexible: cuenta gratuita o planes Plus, Premium, Metal y Ultra según el perfil de cada usuario.",
  },
];

export default function SobreRevolut() {
  return (
    <SectionWrapper id="sobre-revolut" className="bg-black py-24">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Sobre Revolut
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight max-w-2xl">
          El banco digital que está cambiando las reglas
        </h2>

        <div className="grid md:grid-cols-2 gap-10 mb-14">
          <p className="text-white/60 text-lg leading-relaxed">
            Revolut nació en Londres en 2015 y hoy es uno de los bancos digitales más grandes del mundo, con presencia en más de <strong className="text-white">40 países</strong> y más de <strong className="text-white">65 millones de clientes</strong> a nivel global.
          </p>
          <p className="text-white/60 text-lg leading-relaxed">
            En México, opera como <strong className="text-white">Revolut Bank, S.A., Institución de Banca Múltiple</strong>, autorizada por la CNBV y con depósitos protegidos por el IPAB. No es una app más: es un banco regulado con el mismo respaldo que cualquier institución bancaria del país.
          </p>
        </div>

        <p className="text-xs font-bold tracking-[0.18em] uppercase text-white/30 mb-6">
          Lo que define a Revolut
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-14">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-2xl border border-white/8 bg-white/3 hover:border-[#0666EB]/30 hover:bg-white/5 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0666EB]/12 flex items-center justify-center mb-4">
                <Icon size={20} strokeWidth={1.8} className="text-[#0666EB]" />
              </div>
              <h3 className="font-bold text-white mb-2">{title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://www.revolut.com/es-MX/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/25 text-white font-bold text-base hover:border-white hover:bg-white/6 hover:scale-105 transition-all duration-200"
          >
            Conoce Revolut
            <ExternalLink size={15} strokeWidth={2.5} />
          </a>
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
