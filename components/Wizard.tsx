"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, ChevronLeft, ChevronRight, Download, Loader2, Users } from "lucide-react";
import type { RegisterPayload, TeamMember } from "@/app/api/register/route";

/* ── Schemas ─────────────────────────────────────────────── */

const step1Schema = z.object({
  teamName: z.string().min(2, "Escribe el nombre del equipo"),
  memberCount: z.number().min(3).max(5),
});

const contactSchema = z.object({
  contactName: z.string().min(2, "Escribe tu nombre completo"),
  contactPhone: z.string().regex(/^\d{10}$/, "Debe ser un número de 10 dígitos"),
  contactEmail: z.string().email("Correo inválido").endsWith("@tec.mx", "Debe ser un correo @tec.mx"),
});

const memberSchema = z.object({
  nombre: z.string().min(2, "Nombre requerido"),
  carrera: z.string().min(2, "Carrera requerida"),
  semestre: z.number().min(1).max(10),
  correo: z.string().email("Correo inválido").endsWith("@tec.mx", "Debe ser @tec.mx"),
  revtag: z.string().regex(/^@.+/, "Debe empezar con @"),
});

/* ── Types ─────────────────────────────────────────────────── */

type Step1Data = z.infer<typeof step1Schema>;
type ContactData = z.infer<typeof contactSchema>;
type MemberData = z.infer<typeof memberSchema>;

interface FormData {
  step1: Step1Data;
  contact: ContactData;
  members: MemberData[];
  confirmed: boolean;
}

/* ── Helper components ─────────────────────────────────────── */

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1 text-xs text-red-400">{msg}</p>;
}

function Input({
  label,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-bold tracking-widest uppercase text-white/40">{label}</label>
      <input
        {...props}
        className={`px-4 py-3 rounded-xl bg-white/6 border text-white placeholder-white/25 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#0666EB]/50 text-sm ${
          error ? "border-red-500/60" : "border-white/10 focus:border-[#0666EB]/60"
        } ${props.className ?? ""}`}
      />
      <FieldError msg={error} />
    </div>
  );
}

function Select({
  label,
  error,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-bold tracking-widest uppercase text-white/40">{label}</label>
      <select
        {...props}
        className={`px-4 py-3 rounded-xl bg-white/6 border text-white outline-none transition-all duration-200 focus:ring-2 focus:ring-[#0666EB]/50 text-sm cursor-pointer ${
          error ? "border-red-500/60" : "border-white/10 focus:border-[#0666EB]/60"
        }`}
        style={{ backgroundColor: "#111" }}
      >
        {children}
      </select>
      <FieldError msg={error} />
    </div>
  );
}

/* ── Progress bar ───────────────────────────────────────────── */

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-8">
      <div className="flex justify-between text-xs text-white/40 mb-2">
        <span>Paso {current} de {total}</span>
        <span>{Math.round((current / total) * 100)}%</span>
      </div>
      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[#0666EB] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${(current / total) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

/* ── Step 1: Equipo ─────────────────────────────────────────── */

function StepEquipo({ onNext }: { onNext: (d: Step1Data) => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { memberCount: 3 },
  });
  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <div>
        <h3 className="text-2xl font-black text-white mb-1">Tu equipo</h3>
        <p className="text-white/45 text-sm">Dale un nombre a tu equipo y elige cuántos son.</p>
      </div>
      <Input
        label="Nombre del equipo"
        placeholder="Ej: FinTech Crew"
        error={errors.teamName?.message}
        {...register("teamName")}
      />
      <Select
        label="Número de integrantes"
        error={errors.memberCount?.message}
        {...register("memberCount", { valueAsNumber: true })}
      >
        <option value={3}>3 integrantes</option>
        <option value={4}>4 integrantes</option>
        <option value={5}>5 integrantes</option>
      </Select>
      <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-[#0666EB] text-white font-bold hover:bg-[#0452c2] transition-all duration-200">
        Continuar <ChevronRight size={18} strokeWidth={2.5} />
      </button>
    </form>
  );
}

/* ── Step 2: Contacto ───────────────────────────────────────── */

function StepContacto({ onNext, onBack }: { onNext: (d: ContactData) => void; onBack: () => void }) {
  const { register, handleSubmit, formState: { errors } } = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
  });
  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <div>
        <h3 className="text-2xl font-black text-white mb-1">Contacto principal</h3>
        <p className="text-white/45 text-sm">BeLAE se comunicará con el equipo a través de este WhatsApp.</p>
      </div>
      <Input label="Nombre completo" placeholder="Tu nombre completo" error={errors.contactName?.message} {...register("contactName")} />
      <Input label="WhatsApp (10 dígitos)" placeholder="5512345678" maxLength={10} error={errors.contactPhone?.message} {...register("contactPhone")} />
      <Input label="Correo institucional" placeholder="a01234567@tec.mx" type="email" error={errors.contactEmail?.message} {...register("contactEmail")} />
      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex-1 py-4 rounded-full border border-white/15 text-white font-bold hover:border-white/35 transition-all duration-200 flex items-center justify-center gap-2">
          <ChevronLeft size={18} /> Atrás
        </button>
        <button type="submit" className="flex-1 py-4 rounded-full bg-[#0666EB] text-white font-bold hover:bg-[#0452c2] transition-all duration-200 flex items-center justify-center gap-2">
          Continuar <ChevronRight size={18} />
        </button>
      </div>
    </form>
  );
}

/* ── Step 3+: Integrante ────────────────────────────────────── */

function StepIntegrante({
  index,
  totalMembers,
  contactData,
  defaultValues,
  onNext,
  onBack,
}: {
  index: number;
  totalMembers: number;
  contactData: ContactData;
  defaultValues?: Partial<MemberData>;
  onNext: (d: MemberData) => void;
  onBack: () => void;
}) {
  const isPrimero = index === 0;
  const prefilledDefaults: Partial<MemberData> = isPrimero
    ? { nombre: contactData.contactName, correo: contactData.contactEmail, ...(defaultValues ?? {}) }
    : (defaultValues ?? {});

  const { register, handleSubmit, formState: { errors } } = useForm<MemberData>({
    resolver: zodResolver(memberSchema),
    defaultValues: prefilledDefaults,
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div>
        <h3 className="text-2xl font-black text-white mb-1">
          Integrante {index + 1}{" "}
          {isPrimero && <span className="text-white/30 text-base font-medium">(tú)</span>}
        </h3>
        <p className="text-white/45 text-sm">{index + 1} de {totalMembers} integrantes</p>
      </div>
      <Input label="Nombre completo" error={errors.nombre?.message} {...register("nombre")} />
      <Input label="Carrera" placeholder="Ej: ITC, LAG, ETN..." error={errors.carrera?.message} {...register("carrera")} />
      <Select label="Semestre" error={errors.semestre?.message} {...register("semestre", { valueAsNumber: true })}>
        {Array.from({ length: 10 }, (_, i) => (
          <option key={i + 1} value={i + 1}>{i + 1}° semestre</option>
        ))}
      </Select>
      <Input label="Correo institucional (@tec.mx)" type="email" placeholder="a01234567@tec.mx" error={errors.correo?.message} {...register("correo")} />
      <Input label="RevTag" placeholder="@turevtag" error={errors.revtag?.message} {...register("revtag")} />
      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex-1 py-4 rounded-full border border-white/15 text-white font-bold hover:border-white/35 transition-all duration-200 flex items-center justify-center gap-2">
          <ChevronLeft size={18} /> Atrás
        </button>
        <button type="submit" className="flex-1 py-4 rounded-full bg-[#0666EB] text-white font-bold hover:bg-[#0452c2] transition-all duration-200 flex items-center justify-center gap-2">
          {index + 1 < totalMembers ? "Continuar" : "Revisar"} <ChevronRight size={18} />
        </button>
      </div>
    </form>
  );
}

/* ── Confirmación ───────────────────────────────────────────── */

function StepConfirmar({
  data,
  onConfirm,
  onBack,
  loading,
}: {
  data: FormData;
  onConfirm: () => void;
  onBack: () => void;
  loading: boolean;
}) {
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-black text-white mb-1">Confirma tu registro</h3>
        <p className="text-white/45 text-sm">Revisa que todo esté correcto.</p>
      </div>

      {/* Resumen */}
      <div className="rounded-2xl border border-white/10 bg-white/3 p-5 space-y-4 text-sm">
        <div>
          <p className="text-white/35 text-xs uppercase tracking-widest mb-1">Equipo</p>
          <p className="text-white font-bold text-lg">{data.step1.teamName}</p>
          <p className="text-white/45">{data.step1.memberCount} integrantes</p>
        </div>
        <div className="border-t border-white/8 pt-4">
          <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Contacto principal</p>
          <p className="text-white font-semibold">{data.contact.contactName}</p>
          <p className="text-white/55">{data.contact.contactEmail}</p>
          <p className="text-white/55">{data.contact.contactPhone}</p>
        </div>
        <div className="border-t border-white/8 pt-4">
          <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Integrantes</p>
          <div className="space-y-2">
            {data.members.map((m, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{m.nombre}</p>
                  <p className="text-white/40 text-xs">{m.carrera} · {m.semestre}° sem · {m.correo}</p>
                </div>
                <p className="text-[#0666EB] font-bold text-sm">{m.revtag}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Checkbox */}
      <label className="flex items-start gap-3 cursor-pointer">
        <div
          onClick={() => setChecked(!checked)}
          className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
            checked ? "bg-[#0666EB] border-[#0666EB]" : "border-white/25 bg-transparent"
          }`}
        >
          {checked && <Check size={12} strokeWidth={3} className="text-white" />}
        </div>
        <p className="text-white/65 text-sm leading-relaxed">
          Confirmo que todos los integrantes son usuarios activos de Revolut y entendemos los términos del reto.
        </p>
      </label>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 py-4 rounded-full border border-white/15 text-white font-bold hover:border-white/35 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <ChevronLeft size={18} /> Atrás
        </button>
        <button
          onClick={onConfirm}
          disabled={!checked || loading}
          className="flex-1 py-4 rounded-full bg-[#0666EB] text-white font-bold hover:bg-[#0452c2] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <><Loader2 size={18} className="animate-spin" /> Enviando...</>
          ) : (
            <>Enviar registro <ChevronRight size={18} /></>
          )}
        </button>
      </div>
    </div>
  );
}

/* ── Éxito ──────────────────────────────────────────────────── */

function StepExito({ teamName, onDownload }: { teamName: string; onDownload: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-center space-y-6 py-4"
    >
      {/* Checkmark */}
      <div className="flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 20 }}
          className="w-20 h-20 rounded-full bg-[#0666EB] flex items-center justify-center"
        >
          <Check size={36} strokeWidth={3} className="text-white" />
        </motion.div>
      </div>

      <div>
        <h3 className="text-3xl font-black text-white mb-2">¡Equipo registrado!</h3>
        <p className="text-white/55 leading-relaxed">
          <strong className="text-white">{teamName}</strong> está oficialmente en el Reto Revolut × BeLAE.
          Recibirás confirmación por WhatsApp al número proporcionado.
        </p>
      </div>

      <div className="bg-white/5 rounded-2xl p-5 border border-white/10 text-left space-y-2">
        <div className="flex items-center gap-2 text-white/50 text-sm">
          <Users size={15} /> Próximos pasos
        </div>
        <ul className="text-white/65 text-sm space-y-1">
          <li>• Construye tu propuesta para los tres frentes</li>
          <li>• Espera la mentoría con profesores (semana del 25 mayo)</li>
          <li>• Entrega antes del 5 de junio en campus</li>
        </ul>
      </div>

      <button
        onClick={onDownload}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-full border border-white/25 text-white font-bold hover:border-white hover:bg-white/6 hover:scale-105 transition-all duration-200"
      >
        <Download size={18} strokeWidth={2} />
        Descargar convocatoria en PDF
      </button>
    </motion.div>
  );
}

/* ── Main Wizard ─────────────────────────────────────────────── */

function slideProps(dir: number) {
  return {
    initial: { x: dir * 40, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -dir * 40, opacity: 0 },
    transition: { duration: 0.3, ease: "easeOut" as const },
  };
}

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    step1: { teamName: "", memberCount: 3 },
    contact: { contactName: "", contactPhone: "", contactEmail: "" },
    members: [],
    confirmed: false,
  });

  const totalSteps = 2 + formData.step1.memberCount + 1; // step1 + contact + N members + confirm
  const currentStep = step + 1;

  const go = useCallback((n: number) => {
    setDir(n > 0 ? 1 : -1);
    setStep((s) => s + n);
  }, []);

  const handleStep1 = (d: Step1Data) => {
    setFormData((f) => ({ ...f, step1: d }));
    go(1);
  };

  const handleContact = (d: ContactData) => {
    setFormData((f) => ({ ...f, contact: d }));
    go(1);
  };

  const handleMember = (index: number, d: MemberData) => {
    setFormData((f) => {
      const members = [...f.members];
      members[index] = d;
      return { ...f, members };
    });
    go(1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const payload: RegisterPayload = {
        teamName: formData.step1.teamName,
        memberCount: formData.step1.memberCount,
        contactName: formData.contact.contactName,
        contactPhone: formData.contact.contactPhone,
        contactEmail: formData.contact.contactEmail,
        members: formData.members,
      };
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json();
        throw new Error(j.error || "Error al registrar");
      }
      setDone(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    const payload: RegisterPayload = {
      teamName: formData.step1.teamName,
      memberCount: formData.step1.memberCount,
      contactName: formData.contact.contactName,
      contactPhone: formData.contact.contactPhone,
      contactEmail: formData.contact.contactEmail,
      members: formData.members,
    };
    const { downloadPDF } = await import("@/lib/pdf");
    await downloadPDF(payload);
  };

  const memberIndex = step - 2; // steps 0,1 = team/contact; steps 2..N = members; last = confirm

  return (
    <section id="registro" className="bg-black py-24">
      <div className="max-w-lg mx-auto px-6">
        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#0666EB] mb-4">
          Registro
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-12 leading-tight">
          Registra tu equipo
        </h2>

        <div className="bg-[#0D0D0D] rounded-3xl border border-white/8 p-8">
          {!done && <ProgressBar current={currentStep} total={totalSteps} />}

          <AnimatePresence mode="wait" custom={dir}>
            {done ? (
              <motion.div key="exito" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <StepExito teamName={formData.step1.teamName} onDownload={handleDownloadPDF} />
              </motion.div>
            ) : step === 0 ? (
              <motion.div key="s0" {...slideProps(dir)}>
                <StepEquipo onNext={handleStep1} />
              </motion.div>
            ) : step === 1 ? (
              <motion.div key="s1" {...slideProps(dir)}>
                <StepContacto onNext={handleContact} onBack={() => go(-1)} />
              </motion.div>
            ) : step < 2 + formData.step1.memberCount ? (
              <motion.div key={`m${memberIndex}`} {...slideProps(dir)}>
                <StepIntegrante
                  index={memberIndex}
                  totalMembers={formData.step1.memberCount}
                  contactData={formData.contact}
                  defaultValues={formData.members[memberIndex]}
                  onNext={(d) => handleMember(memberIndex, d)}
                  onBack={() => go(-1)}
                />
              </motion.div>
            ) : (
              <motion.div key="confirm" {...slideProps(dir)}>
                <StepConfirmar
                  data={formData}
                  onConfirm={handleSubmit}
                  onBack={() => go(-1)}
                  loading={loading}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {error && (
            <p className="mt-4 text-red-400 text-sm text-center">{error}</p>
          )}
        </div>
      </div>
    </section>
  );
}
