import Link from "next/link";

import { getMyChallenges } from "@/lib/challenges/access";
import { CHALLENGES, MIN_POR_CHALLENGE, PASS_COURSE, isAvailable } from "@/lib/challenges/catalog";
import { getMyEnrollments } from "@/lib/data/enrollment";
import { getCurrentProfile } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { withLocale } from "@/lib/i18n/routing";
import "@/components/campus/cross-sell/cross-sell.scss";

// ══════════════════════════════════════════════════════════
//  Del programa a los challenges, y de los challenges al programa
//
//  Un aviso en cada sección del campus para que nadie se quede con la mitad
//  de lo que hay:
//   · en lo del programa (Inicio, tareas, progreso, módulos), a quien no
//     tiene el pase: los 45 MIN CHALLENGES, con el primero gratis;
//   · en lo de los challenges, a quien no está matriculado en un programa:
//     Remote Founder y Remote Professional.
//  `donde="auto"` elige por la persona: si no tiene programa, el programa;
//  si lo tiene, los challenges. Si ya lo tiene todo, no sale nada.
// ══════════════════════════════════════════════════════════

const PROGRAMAS_CAMPUS = new Set(["core", "remote-professional", "remote-founder"]);

const COPY = {
  es: {
    chK: "45 MIN CHALLENGES",
    chTitle: "Aplica lo que aprendes en 45 minutos",
    chBody: "{n} challenges en vídeo para construir algo real mientras miras: tu landing, tus primeros leads, tu primer agente de IA. El primero es gratis con tu cuenta.",
    chStarted: "Tienes challenges a medias: el vídeo te espera donde lo dejaste.",
    chCta: "Ver los challenges",
    chCtaStarted: "Seguir con mis challenges",
    chMeta: "{min} min de contenido · uno suelto o todos con el pase",
    prK: "El programa completo",
    prTitle: "¿Quieres ir más allá de un challenge?",
    prBody: "Los challenges resuelven una tarea en 45 minutos. Los programas te llevan de principio a fin, en directo y con profesorado, sobre tu propio objetivo.",
    founder: "Remote Founder",
    founderSub: "Construye un negocio que vende fuera · 13 semanas",
    pro: "Remote Professional",
    proSub: "Consigue tu empleo remoto internacional · 8 semanas",
    prCta: "Ver el programa",
    paid: "¿Ya te has matriculado? Puede tardar unos minutos en activarse; si no, escríbenos a admin@activexremote.com.",
  },
  en: {
    chK: "45 MIN CHALLENGES",
    chTitle: "Put what you learn into practice in 45 minutes",
    chBody: "{n} video challenges to build something real as you watch: your landing page, your first leads, your first AI agent. The first one is free with your account.",
    chStarted: "You have challenges in progress: the video is waiting where you left it.",
    chCta: "See the challenges",
    chCtaStarted: "Continue my challenges",
    chMeta: "{min} min of content · one by one or all with the pass",
    prK: "The full programme",
    prTitle: "Want to go further than a challenge?",
    prBody: "Challenges solve one task in 45 minutes. The programmes take you from start to finish, live and with teachers, on your own goal.",
    founder: "Remote Founder",
    founderSub: "Build a business that sells abroad · 13 weeks",
    pro: "Remote Professional",
    proSub: "Land your international remote job · 8 weeks",
    prCta: "See the programme",
    paid: "Already enrolled? It can take a few minutes to activate; otherwise email admin@activexremote.com.",
  },
} as const;

export async function CrossSell({ donde = "auto", empezados = false }: { donde?: "programa" | "challenges" | "auto"; empezados?: boolean }) {
  const profile = await getCurrentProfile();
  if (!profile || profile.role === "comercial") return null;
  const [{ locale }, matriculas, mine] = await Promise.all([getI18n(), getMyEnrollments(), getMyChallenges()]);
  const L = COPY[locale === "en" ? "en" : "es"];
  const tienePrograma = profile.role !== "alumno" ? false : matriculas.some((m) => PROGRAMAS_CAMPUS.has(m.course));
  const tienePase = mine.pass || matriculas.some((m) => m.course === PASS_COURSE);

  // En lo del programa se ofrecen los challenges; en lo de challenges, el programa.
  const tipo = donde === "auto" ? (tienePrograma || profile.role !== "alumno" ? "challenges" : "programa") : donde === "programa" ? "challenges" : "programa";
  if (tipo === "challenges" && tienePase && profile.role === "alumno") return null;
  if (tipo === "programa" && tienePrograma) return null;

  if (tipo === "challenges") {
    const n = CHALLENGES.filter(isAvailable).length;
    return (
      <aside className="axr-xs axr-xs--ch" aria-label={L.chK}>
        <div className="axr-xs__body">
          <span className="axr-xs__k">{L.chK}</span>
          <strong>{L.chTitle}</strong>
          <p>{empezados ? L.chStarted : L.chBody.replace("{n}", String(n))}</p>
          <small>{L.chMeta.replace("{min}", String(n * MIN_POR_CHALLENGE))}</small>
        </div>
        <Link href="/mis-challenges" className="axr-xs__cta">
          {empezados ? L.chCtaStarted : L.chCta} →
        </Link>
      </aside>
    );
  }

  return (
    <aside className="axr-xs axr-xs--pr" aria-label={L.prK}>
      <div className="axr-xs__body">
        <span className="axr-xs__k">{L.prK}</span>
        <strong>{L.prTitle}</strong>
        <p>{L.prBody}</p>
        <small>{L.paid}</small>
      </div>
      <div className="axr-xs__progs">
        <Link href={withLocale(locale, "/cursos/remote-founder")} className="axr-xs__prog">
          <b>{L.founder}</b>
          <span>{L.founderSub}</span>
          <em>{L.prCta} →</em>
        </Link>
        <Link href={withLocale(locale, "/cursos/remote-professional")} className="axr-xs__prog">
          <b>{L.pro}</b>
          <span>{L.proSub}</span>
          <em>{L.prCta} →</em>
        </Link>
      </div>
    </aside>
  );
}
