import Image from "next/image";
import { ExternalLink, Download } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/8 py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          {/* Logos */}
          <div className="flex items-center gap-4">
            <Image src="/logos/logo-revolut.png" alt="Revolut" width={90} height={28} className="h-7 w-auto object-contain" />
            <span className="text-white/25 text-lg font-light">×</span>
            <Image src="/logos/logo-belae.png" alt="BeLAE" width={55} height={28} className="h-7 w-auto object-contain" />
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6 text-sm">
            <a
              href="/convocatoria-reto-revolut-belae.pdf"
              download
              className="flex items-center gap-1.5 text-white/45 hover:text-white transition-colors"
            >
              <Download size={14} /> Convocatoria PDF
            </a>
            <a
              href="https://www.instagram.com/belae_ccm?igsh=dmw4c3h1eDNkdWF5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/45 hover:text-white transition-colors"
            >
              <ExternalLink size={14} /> Instagram BeLAE
            </a>
            <a
              href="https://www.revolut.com/es-MX/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/45 hover:text-white transition-colors"
            >
              <ExternalLink size={14} /> Revolut oficial
            </a>
          </nav>
        </div>

        <div className="mt-10 pt-8 border-t border-white/6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © 2026 BeLAE · Tecnológico de Monterrey · Campus Ciudad de México
          </p>
          <p className="text-white/20 text-xs">
            En colaboración con Revolut Bank, S.A., Institución de Banca Múltiple
          </p>
        </div>
      </div>
    </footer>
  );
}
