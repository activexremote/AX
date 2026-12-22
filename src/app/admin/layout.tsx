import { headers } from "next/headers";
import { actividadesCopy } from "@/lib/i18n/actividades";
import { notFound, redirect } from "next/navigation";

import { AyudaPanel } from "@/components/admin/ayuda/ayuda-panel";
import { MenuAdmin, type GrupoMenu } from "@/components/admin/menu-admin";
import { ayudaPanelCopy } from "@/lib/i18n/ayuda-panel";
import { getCurrentProfile, userInitials } from "@/lib/data/profile";
import { getI18n } from "@/lib/i18n/server";
import { pubCopy } from "@/lib/i18n/publicaciones";
import { banCopy } from "@/lib/i18n/banners";
import { drCopy } from "@/lib/i18n/dry-run";
import { comCopy } from "@/lib/i18n/comercial";
import { kpisCopy } from "@/lib/i18n/kpis";
import { marketingCopy } from "@/lib/i18n/marketing";
import { adminChallengesCopy } from "@/lib/i18n/admin-challenges";
import { PATH_HEADER } from "@/lib/i18n/routing";
import { RUTA_COMERCIAL, rutaPermitida } from "@/lib/comercial/acceso";
import { contarPendientes } from "@/lib/social/panel";
import "@/app/admin/admin.scss";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login");
  if (profile.role !== "administrador" && profile.role !== "profesor" && profile.role !== "comercial") {
    redirect("/");
  }
  // El equipo comercial sólo tiene su gestor. Sin la ruta (no debería
  // pasar: la pone el proxy) no se arriesga nada: 404 antes que enseñar otra
  // sección, y sin redirigir, que podría dar vueltas.
  const comercial = profile.role === "comercial";
  if (comercial) {
    const ruta = (await headers()).get(PATH_HEADER);
    if (!ruta) notFound();
    if (!rutaPermitida(profile.role, ruta)) redirect(RUTA_COMERCIAL);
  }
  const admin = profile.role === "administrador";
  const [{ t, locale }, pendientes] = await Promise.all([getI18n(), admin ? contarPendientes() : null]);
  const pc = pubCopy[locale];
  const bc = banCopy[locale];
  const a = t.admin;
  const cc = comCopy[locale];
  const grupoComercial: GrupoMenu = {
    label: cc.navGroup,
    items: [
      { href: `${RUTA_COMERCIAL}/leads`, label: cc.navLeads, icon: "telefono" },
      { href: `${RUTA_COMERCIAL}/analisis`, label: cc.navAnalisis, icon: "grafica" },
      { href: `${RUTA_COMERCIAL}/material`, label: cc.navMaterial, icon: "maletin" },
      { href: `${RUTA_COMERCIAL}/calculadora`, label: cc.navCalc, icon: "euro" },
      { href: `${RUTA_COMERCIAL}/playbook`, label: cc.navPlaybook, icon: "manual" },
      // Inversión, ingresos y coste por alumno: sólo administración.
      ...(profile.role === "administrador"
        ? [
            { href: `${RUTA_COMERCIAL}/kpis`, label: kpisCopy[locale].nav, icon: "grafica" as const },
            // Inversión, leads y ventas por línea de negocio y por canal.
            { href: "/admin/marketing", label: marketingCopy[locale].nav, icon: "megafono" as const },
          ]
        : []),
    ],
  };

  // El profesorado ve lo suyo (formación); el resto es del equipo.
  const grupos: GrupoMenu[] = comercial
    ? [grupoComercial]
    : [
    { items: [{ href: "/admin", label: a.navSummary, icon: "inicio", exact: true }] },
    {
      label: a.navGroupTeaching,
      items: [
        { href: "/admin/manual", label: a.navManual, icon: "manual" },
        { href: "/admin/modulos", label: a.navModulesShort, icon: "libro" },
        { href: "/admin/tareas", label: a.navTasksShort, icon: "tareas" },
        { href: "/admin/respuestas", label: actividadesCopy[locale].aNav, icon: "revisar" },
        { href: "/admin/guia-profesores", label: a.navTeacherGuideShort, icon: "birrete" },
        { href: "/admin/asistente", label: a.navAssistantShort, icon: "chat" },
      ],
    },
    ...(admin
      ? ([
          {
            label: a.navGroupStudents,
            items: [
              { href: "/admin/matriculas", label: a.navOrdersShort, icon: "tarjeta" },
              { href: "/admin/challenges", label: adminChallengesCopy[locale].nav, icon: "reloj" },
              { href: "/admin/ventas-automaticas", label: locale === "en" ? "Automated sales" : "Ventas automáticas", icon: "correo" },
              { href: "/admin/newsletter", label: "Newsletter", icon: "grafica" },
              { href: "/admin/afiliados", label: locale === "en" ? "Affiliates" : "Afiliados", icon: "euro" },
              { href: "/admin/usuarios", label: a.navUsers, icon: "usuarios" },
              { href: "/admin/dry-run", label: drCopy[locale].nav, icon: "play" },
            ],
          },
          grupoComercial,
          {
            label: a.navGroupMarketing,
            items: [
              {
                href: "/admin/publicaciones",
                label: pc.nav,
                icon: "megafono",
                badge: pendientes?.revisar || undefined,
                tono: "alerta",
                sub: [
                  { href: "/admin/publicaciones", label: pc.tabSummary },
                  { href: "/admin/publicaciones/revisar", label: pc.uReview, badge: pendientes?.revisar || undefined, tono: "alerta" },
                  { href: "/admin/publicaciones/calendario", label: pc.tabCalendar },
                  { href: "/admin/publicaciones/nevera", label: pc.tabFridge, badge: pendientes?.nevera || undefined },
                  { href: "/admin/publicaciones/nueva", label: `+ ${pc.new}` },
                ],
              },
              {
                href: "/admin/banners",
                label: bc.nav,
                icon: "imagen",
                sub: [
                  { href: "/admin/banners", label: a.navCampaigns },
                  { href: "/admin/banners/galeria", label: bc.tabGallery },
                  { href: "/admin/banners/clonar", label: bc.tabClone },
                  { href: "/admin/banners/normas", label: bc.tabRules },
                  { href: "/admin/banners/nueva", label: `+ ${bc.new}` },
                ],
              },
            ],
          },
          {
            label: a.navGroupSettings,
            items: [
              { href: "/admin/ia", label: a.navAi, icon: "chispa" },
              { href: "/admin/conexiones", label: a.navConnections, icon: "enchufe" },
              { href: "/admin/slack", label: a.navSlackShort, icon: "almohadilla" },
            ],
          },
        ] satisfies GrupoMenu[])
      : []),
      ];

  return (
    <div className="axr-admin">
      <MenuAdmin
        grupos={grupos}
        persona={{ nombre: profile.full_name || profile.email || "—", rol: t.common[`role_${profile.role}` as const], iniciales: userInitials(profile) }}
        textos={{ open: a.navOpenMenu, close: a.navCloseMenu, viewCampus: a.navViewCampus, panel: a.panel }}
      />
      <main className="axr-admin__main">{children}</main>
      {/* La ayuda del panel: cómo funciona cada sección y dónde está cada cosa. */}
      <AyudaPanel textos={ayudaPanelCopy[locale][profile.role as "administrador" | "profesor" | "comercial"]} />
    </div>
  );
}
