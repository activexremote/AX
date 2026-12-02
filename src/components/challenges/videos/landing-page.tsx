"use client";

import type { CSSProperties, ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { Camera, Caret, Cursor, Spot, ease, inn, pop, prog, rise, track, typed, typingDone, window_ } from "@/components/challenges/player/anim";
import { AppWindow, CodeLines, Keys, Toast, ToolGlyph, type SceneProps } from "@/components/challenges/videos/kit";
import { BRIEF_EXAMPLE, GTM_TAGS, PROMPT_SYSTEM } from "@/lib/challenges/videos/landing-page";

// ══════════════════════════════════════════════════════════
//  Challenge 02 · Construye tu landing page en 45 minutos (PRO)
//  Las 23 escenas. El guion (tiempos y narración) está en
//  lib/challenges/videos/landing-page.ts: los instantes de aquí van atados a
//  esos subtítulos, así que si se mueve uno hay que mover el otro.
//
//  Las pantallas son recreaciones con nuestro trazo de Claude, Framer,
//  Cal.com, Google Tag Manager, GA4, Meta y PageSpeed: misma distribución y
//  nombres de menús, sin logotipos ni capturas. Los estilos propios de este
//  challenge van en CSS (prefijo lp-) dentro del propio archivo para no tocar
//  la hoja compartida del reproductor.
// ══════════════════════════════════════════════════════════

const BRAND = "#5b3df0";
const TEAL = "#0f7b6c";
const GTM_ID = "GTM-K7P4X2Q";
const GA_ID = "G-7QX2LM4KPD";
const SITE = "orbita.framer.website";

const CSS = `
.lp{position:absolute;inset:0;overflow:hidden;font-family:var(--axr-sans,Inter,system-ui,sans-serif);color:#161326}
.lp--dark{background:radial-gradient(circle at 20% 10%,#2c2370 0,#161326 55%);color:#fff}
.lp--soft{background:radial-gradient(circle at 80% 0%,#e9e5ff 0,#f4f3fb 50%,#eceaf6 100%)}
.lp-head{position:absolute;left:60px;top:34px;right:60px;z-index:4}
.lp-head small{display:block;font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#8d7dff}
.lp--soft .lp-head small{color:#5b3df0}
.lp-head b{display:block;margin-top:4px;font-size:34px;letter-spacing:-.03em;line-height:1.1}
.lp-turn{position:absolute;right:40px;top:30px;z-index:45;display:inline-flex;gap:10px;align-items:center;padding:10px 18px;border-radius:999px;background:linear-gradient(90deg,#5b4bf5,#e4462f);color:#fff;font-weight:800;font-size:18px;box-shadow:0 12px 30px rgba(91,75,245,.45)}
.lp-turn span{padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.22);font-size:14px}
.lp-tag{position:absolute;z-index:44;padding:6px 12px;border-radius:999px;background:#fff4dc;color:#7a5200;font-size:12.5px;font-weight:800;letter-spacing:.02em;box-shadow:0 6px 18px rgba(0,0,0,.18)}
.lp-mark{display:inline-grid;place-items:center;flex:none;font-weight:800;font-style:normal;letter-spacing:-.02em}
.lp-card{position:absolute;background:#fff;color:#161326;border-radius:18px;box-shadow:0 24px 70px rgba(22,19,38,.28)}
.lp-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;font-size:11.5px;font-weight:700;background:#f1eefe;color:#3c24c4;white-space:nowrap}
.lp-chip.is-ok{background:#e2f5ef;color:#0b6b5c}
.lp-chip.is-bad{background:#fdecea;color:#b3261e}
.lp-chip.is-warn{background:#fff4dc;color:#7a5200}
.lp-mono{font-family:var(--axr-code,ui-monospace,SFMono-Regular,Menlo,monospace)}
/* tabla genérica */
.lp-tbl{display:grid;font-size:13px}
.lp-tbl>div{display:grid;align-items:center;border-bottom:1px solid #ecebf3;padding:8px 12px;gap:12px}
.lp-tbl>.is-th{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#6c6880;background:#f7f6fb;border-radius:10px 10px 0 0}
.lp-tbl>.is-hl{background:#fff7e3;box-shadow:inset 3px 0 0 #ffb547}
/* comparativa */
.lp-cmp{position:absolute;left:44px;right:44px;top:128px;display:grid;gap:10px}
.lp-cmp__row{display:grid;grid-template-columns:200px 1.25fr 1fr 1fr;gap:10px;align-items:stretch}
.lp-cmp__job{display:grid;align-content:center;gap:4px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)}
.lp-cmp__job b{font-size:15px;line-height:1.2}
.lp-cmp__job small{font-size:11px;color:#b9b2ff;letter-spacing:.08em;text-transform:uppercase;font-weight:800}
.lp-cmp__opt{position:relative;display:grid;align-content:start;gap:3px;padding:11px 14px;border-radius:14px;background:#fff;color:#161326;min-height:96px}
.lp-cmp__opt b{font-size:16px;display:flex;align-items:center;gap:8px}
.lp-cmp__opt span{font-size:12px;color:#55516a;line-height:1.35}
.lp-cmp__opt em{font-style:normal;font-size:11.5px;font-weight:700;color:#0b6b5c}
.lp-cmp__opt.is-pick{box-shadow:0 0 0 3px #ffb547,0 18px 40px rgba(0,0,0,.35)}
.lp-cmp__opt.is-alt{background:rgba(255,255,255,.88)}
.lp-cmp__badge{position:absolute;right:10px;top:10px;font-style:normal;padding:2px 8px;border-radius:999px;background:#ffb547;color:#161326;font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase}
/* enlaces */
.lp-links{position:absolute;left:110px;right:110px;top:118px;display:grid;gap:9px}
.lp-link{display:grid;grid-template-columns:44px 170px 1fr 250px 30px;gap:14px;align-items:center;padding:11px 16px;border-radius:14px;background:#fff;box-shadow:0 10px 30px rgba(41,29,112,.12);border:1px solid #ebe9f4}
.lp-link b{font-size:16px}
.lp-link .lp-mono{font-size:12.5px;color:#3c24c4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lp-link small{font-size:12px;color:#6c6880;line-height:1.3}
.lp-link.is-done{border-color:#bfe7dd;background:#f3fbf8}
.lp-ok{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;border:2px solid #cfcbe3;color:#fff;font-weight:800;font-size:14px}
.is-done .lp-ok{background:#0f9d8a;border-color:#0f9d8a}
/* archivos */
.lp-file{position:absolute;top:200px;width:218px;height:300px;padding:20px 18px;border-radius:20px;background:#fff;color:#161326;display:grid;align-content:start;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.lp-file b{font-size:16px;line-height:1.25}
.lp-file small{font-size:12.5px;color:#55516a;line-height:1.4}
.lp-file__ico{position:relative;width:58px;height:72px;border-radius:8px;display:grid;place-items:end center;padding-bottom:9px;color:#fff;font-weight:800;font-size:13px;letter-spacing:.04em}
.lp-file__ico::after{content:"";position:absolute;right:0;top:0;width:18px;height:18px;background:rgba(255,255,255,.45);border-bottom-left-radius:6px}
.lp-file__name{font-size:11.5px;color:#3c24c4;word-break:break-all}
.lp-file__use{margin-top:auto;font-size:11.5px;font-weight:700;color:#0b6b5c}
/* documento */
.lp-doc{position:absolute;inset:0;background:#e9e8ee;display:flex;flex-direction:column}
.lp-doc__bar{display:flex;align-items:center;gap:16px;height:38px;padding:0 16px;background:#fff;border-bottom:1px solid #dedce6;font-size:12.5px;color:#4b4860}
.lp-doc__bar b{color:#185abd}
.lp-doc__page{margin:18px auto 0;width:860px;flex:1;background:#fff;padding:28px 40px;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.lp-doc__page h3{margin:0 0 4px;font-size:22px;color:#5b3df0}
.lp-doc__page p{margin:0 0 14px;font-size:13px;color:#55516a}
.lp-brief{display:grid;border:1px solid #d9d5ea;border-radius:4px;overflow:hidden}
.lp-brief>div{display:grid;grid-template-columns:210px 1fr;border-top:1px solid #e6e3f0;font-size:14px;min-height:40px}
.lp-brief>div:first-child{border-top:0;background:#5b3df0;color:#fff;font-weight:700;font-size:12px}
.lp-brief>div>*{padding:9px 12px}
.lp-brief>div>b{background:#faf9fe;color:#3d3a4d;font-weight:700;font-size:13px}
.lp-brief>div:first-child>b{background:transparent;color:#fff}
/* Claude */
.lp-cl{position:absolute;inset:0;display:flex;background:#faf9f5;color:#1f1e1d;font-size:13.5px}
.lp-cl__side{width:210px;flex:none;padding:16px 12px;background:#f2f0e9;border-right:1px solid #e6e2d6;display:grid;align-content:start;gap:6px}
.lp-cl__side span{padding:7px 10px;border-radius:8px;color:#3d3929}
.lp-cl__side .is-on{background:#e6e2d6;font-weight:600}
.lp-cl__side small{margin-top:10px;padding:0 10px;font-size:11px;color:#8a8574}
.lp-cl__new{display:flex;align-items:center;gap:8px;font-weight:600}
.lp-cl__new i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#c96442;color:#fff;font-style:normal;font-size:14px}
.lp-cl__main{flex:1;position:relative;display:flex;flex-direction:column;min-width:0}
.lp-cl__top{display:flex;align-items:center;gap:10px;height:48px;padding:0 24px;border-bottom:1px solid #ece9df;font-size:13px;color:#6b6656}
.lp-cl__top b{color:#1f1e1d;font-size:14px}
.lp-cl__thread{flex:1;overflow:hidden;padding:18px 56px 0;display:flex;flex-direction:column;gap:12px}
.lp-cl__user{align-self:flex-end;max-width:72%;padding:10px 14px;border-radius:14px;background:#f0eee6;font-size:13px;line-height:1.45}
.lp-cl__ans{font-size:13px;line-height:1.5}
.lp-cl__input{margin:8px 56px 18px;min-height:62px;padding:12px 16px;border-radius:16px;background:#fff;border:1px solid #e0dcd0;box-shadow:0 2px 8px rgba(0,0,0,.04);font-size:13px;display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.lp-cl__input.is-focus{border-color:#c96442;box-shadow:0 0 0 3px rgba(201,100,66,.15)}
.lp-cl__ph{color:#9a9483}
.lp-cl__foot{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#8a8574}
.lp-cl__send{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#c96442;color:#fff;font-weight:800}
.lp-cl__proj{padding:22px 30px;display:grid;grid-template-columns:1fr 330px;gap:22px;flex:1;min-height:0}
.lp-cl__proj h2{margin:0 0 4px;font-size:24px;font-weight:600;font-family:Georgia,serif}
.lp-cl__box{padding:14px 16px;border-radius:12px;background:#fff;border:1px solid #e6e2d6}
.lp-cl__box b{font-size:13.5px}
.lp-cl__box small{display:block;color:#8a8574;font-size:12px;margin-top:2px}
.lp-cl__filerow{display:flex;align-items:center;gap:10px;margin-top:10px;padding:8px 10px;border-radius:8px;background:#faf9f5;border:1px solid #ece9df;font-size:12.5px}
.lp-cl__filerow i{display:grid;place-items:center;width:26px;height:30px;border-radius:4px;color:#fff;font-style:normal;font-size:9px;font-weight:800}
.lp-cl__modal{position:absolute;left:120px;right:120px;top:56px;bottom:40px;z-index:10;padding:20px 22px;border-radius:16px;background:#fff;border:1px solid #e0dcd0;box-shadow:0 30px 80px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:10px}
.lp-cl__modal b{font-size:16px}
.lp-cl__area{flex:1;padding:12px 14px;border-radius:10px;border:1px solid #c96442;font-size:12px;line-height:1.5;white-space:pre-wrap;overflow:hidden;color:#3d3929}
.lp-cl__btn{align-self:flex-end;padding:8px 16px;border-radius:8px;background:#1f1e1d;color:#fff;font-weight:600;font-size:12.5px}
.lp-cl__map{display:grid;border:1px solid #e6e2d6;border-radius:10px;overflow:hidden;background:#fff}
.lp-cl__map>div{display:grid;grid-template-columns:170px 1fr;border-top:1px solid #efece3;font-size:12.5px}
.lp-cl__map>div:first-child{border-top:0;background:#f5f3ec;font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:#6b6656}
.lp-cl__map>div>*{padding:5px 12px}
.lp-cl__map>div>b{font-weight:600;color:#3d3929;background:#fcfbf8}
.lp-miss{display:inline-block;padding:1px 7px;border-radius:5px;background:#fdecea;color:#b3261e;font-weight:700;font-size:11.5px}
.lp-blocks{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.lp-block{padding:9px 12px;border-radius:10px;background:#fff;border:1px solid #e6e2d6;font-size:12px;line-height:1.4}
.lp-block b{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#c96442;margin-bottom:2px}
.lp-block strong{display:block;font-size:13.5px;color:#1f1e1d}
.lp-block span{color:#55514a}
.lp-block em{display:inline-block;margin-top:4px;font-style:normal;padding:2px 8px;border-radius:999px;background:#5b3df0;color:#fff;font-size:11px;font-weight:700}
.lp-block u{text-decoration:none;display:block;margin-top:3px;font-size:11px;color:#8a8574}
.lp-cut{background-image:linear-gradient(#e4462f,#e4462f);background-repeat:no-repeat;background-position:0 55%}
.lp-score{display:grid;border:1px solid #e6e2d6;border-radius:10px;overflow:hidden;background:#fff;position:relative}
.lp-score__row{position:absolute;left:0;right:0;height:38px;display:grid;grid-template-columns:34px 1fr 64px 64px 64px 64px 64px;align-items:center;font-size:12.5px;border-top:1px solid #efece3;background:#fff}
.lp-score__row>*{padding:0 8px;text-align:center}
.lp-score__row>span:nth-child(2){text-align:left}
.lp-score__row.is-th{top:0;border-top:0;background:#f5f3ec;font-weight:700;font-size:10.5px;text-transform:uppercase;letter-spacing:.04em;color:#6b6656}
.lp-score__row.is-th .is-pulse{color:#c96442}
.lp-score__row.is-win{background:#fff7e3;box-shadow:inset 0 0 0 2px #ffb547;z-index:2}
.lp-score__row b{font-size:14px}
/* Framer */
.lp-fr{position:absolute;inset:0;display:flex;flex-direction:column;background:#111;color:#e8e8ea;font-size:12px}
.lp-fr__top{flex:none;display:flex;align-items:center;gap:14px;height:42px;padding:0 12px;border-bottom:1px solid #262628}
.lp-fr__top span{color:#a8a8ae}
.lp-fr__bp{margin:0 auto;display:flex;gap:4px;padding:3px;border-radius:8px;background:#1c1c1e}
.lp-fr__bp span{padding:4px 10px;border-radius:6px;font-size:11px}
.lp-fr__bp .is-on{background:#2f2f33;color:#fff}
.lp-fr__pub{padding:6px 14px;border-radius:8px;background:#0a84ff;color:#fff!important;font-weight:700}
.lp-fr__body{flex:1;display:flex;min-height:0}
.lp-fr__left,.lp-fr__right{flex:none;width:196px;padding:10px;background:#161618;overflow:hidden;display:grid;align-content:start;gap:5px}
.lp-fr__left{border-right:1px solid #262628}
.lp-fr__right{width:236px;border-left:1px solid #262628;grid-template-columns:minmax(0,1fr)}
.lp-fr__left small,.lp-fr__right small{margin-top:8px;color:#77777e;font-size:10px;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.lp-fr__left span{padding:5px 8px;border-radius:6px;color:#c9c9ce}
.lp-fr__left .is-on{background:#0a84ff26;color:#fff}
.lp-fr__prop{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:#1e1e21;color:#c9c9ce}
.lp-fr__prop b{min-width:0;color:#fff;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lp-fr__prop.is-hl{box-shadow:0 0 0 1.5px #0a84ff;background:#0a84ff1f}
.lp-fr__sw{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:6px}
.lp-fr__tog{display:inline-block;width:26px;height:15px;border-radius:999px;background:#3a3a3e;position:relative}
.lp-fr__tog::after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:left .2s}
.lp-fr__tog.is-on{background:#0a84ff}
.lp-fr__tog.is-on::after{left:13px}
.lp-fr__canvas{position:relative;flex:1;overflow:hidden;background:#1e1e20;background-image:radial-gradient(#2c2c30 1px,transparent 1px);background-size:16px 16px}
.lp-fr__frame{position:absolute;top:20px;left:50%;background:#fff;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px #0a84ff44}
.lp-fr__frame>small{position:absolute;left:0;top:-16px;color:#8e8e94;font-size:10px}
.lp-fr__modal{position:absolute;z-index:20;padding:18px;border-radius:16px;background:#1c1c1e;color:#e8e8ea;box-shadow:0 40px 100px rgba(0,0,0,.6),0 0 0 1px #333;display:grid;gap:10px}
.lp-fr__modal b{font-size:15px}
.lp-fr__area{padding:10px 12px;border-radius:10px;background:#111;border:1px solid #333;font-size:11.5px;line-height:1.5;white-space:pre-wrap;overflow:hidden;color:#d0d0d5}
.lp-fr__go{justify-self:start;padding:8px 16px;border-radius:9px;background:#0a84ff;color:#fff;font-weight:700}
.lp-fr__code{padding:8px 10px;border-radius:8px;background:#0b0b0c;border:1px solid #333}
.lp-fr__code .axr-vk-code{font-size:9.5px;line-height:1.5}
/* La landing de ejemplo */
.lp-orb{background:#fff;color:#161326;font-size:11px;line-height:1.45;transform-origin:0 0}
.lp-orb__nav{display:flex;align-items:center;justify-content:space-between;padding:12px 22px}
.lp-orb__nav b{display:inline-flex;gap:6px;align-items:center;font-size:14px}
.lp-orb__nav span{color:#6c6880;font-size:10px}
.lp-orb__btn{display:inline-block;padding:9px 15px;border-radius:999px;color:#fff;font-weight:700;font-size:11px;transition:background .4s}
.lp-orb__btn.is-sm{padding:5px 11px;font-size:10px}
.lp-orb section{padding:20px 22px}
.lp-orb h1{margin:6px 0 8px;font-size:30px;line-height:1.04;letter-spacing:-.03em}
.lp-orb h2{margin:0 0 10px;font-size:17px;letter-spacing:-.02em}
.lp-orb p{margin:0 0 10px;color:#55516a}
.lp-orb__k{font-size:9.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase}
.lp-orb__hero{display:grid;grid-template-columns:1.5fr 1fr;gap:10px;align-items:center}
.lp-orb__q{display:grid;gap:6px}
.lp-orb__q i{padding:8px 10px;border-radius:9px;background:#fff;font-style:italic;color:#3d3a4d}
.lp-orb__cards{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lp-orb__cards div{padding:10px;border:1px solid #ebe9f4;border-radius:10px}
.lp-orb__cards b{display:block;font-size:11.5px}
.lp-orb__proof{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:6px}
.lp-orb__proof b{display:block;font-size:17px;letter-spacing:-.02em}
.lp-orb__proof span{color:#6c6880;font-size:9.5px}
.lp-orb__steps{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.lp-orb__steps div{display:flex;gap:7px;align-items:center;padding:8px;border:1px solid #ebe9f4;border-radius:10px;font-weight:600}
.lp-orb__steps i{display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;color:#fff;font-style:normal;font-size:10px}
.lp-orb__faq div{padding:7px 0;border-bottom:1px solid #ebe9f4;font-weight:700}
.lp-orb__form{display:grid;gap:7px;max-width:300px;margin:0 auto;text-align:left}
.lp-orb__form label{display:grid;gap:3px;font-size:10px;font-weight:700;color:#55516a}
.lp-orb__form label span{min-height:28px;padding:6px 10px;border-radius:8px;border:1px solid #d8d5e6;background:#fff;font-size:11.5px;color:#161326;font-weight:400}
.lp-orb__form .lp-orb__btn{text-align:center;padding:10px}
.lp-orb__chk{display:flex!important;grid-template-columns:none!important;align-items:flex-start;gap:6px;font-weight:400!important;font-size:9.5px!important}
.lp-orb__chk i{flex:none;width:12px;height:12px;border-radius:3px;border:1.5px solid #8a8597;margin-top:1px}
.lp-orb__chk i.is-on{background:#5b3df0;border-color:#5b3df0}
.lp-orb.is-mobile h1{font-size:24px}
.lp-orb.is-mobile .lp-orb__hero,.lp-orb.is-mobile .lp-orb__cards,.lp-orb.is-mobile .lp-orb__proof,.lp-orb.is-mobile .lp-orb__steps{grid-template-columns:1fr}
.lp-orb .is-skel h1,.lp-orb .is-skel h2,.lp-orb .is-skel p,.lp-orb .is-skel i,.lp-orb .is-skel b,.lp-orb .is-skel span:not(.lp-orb__btn){color:transparent!important;background:#ecebf3!important;border-radius:5px}
.lp-cal{border:1px solid #e5e7eb;border-radius:12px;display:grid;grid-template-columns:150px 1fr;overflow:hidden;background:#fff}
.lp-cal__info{padding:12px;border-right:1px solid #e5e7eb;font-size:10.5px;color:#4b5563;display:grid;align-content:start;gap:4px}
.lp-cal__info b{color:#111827;font-size:13px}
.lp-cal__grid{padding:10px 12px;display:grid;grid-template-columns:repeat(7,1fr);gap:4px;font-size:10px;text-align:center}
.lp-cal__grid span{padding:5px 0;border-radius:6px;color:#9ca3af}
.lp-cal__grid .is-av{background:#f3f4f6;color:#111827;font-weight:700}
.lp-cal__grid .is-sel{background:#111827;color:#fff}
.lp-cal__slots{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:4px}
.lp-cal__slots span{border:1px solid #d1d5db;color:#111827;font-weight:600}
/* Cal.com editor */
.lp-cc{position:absolute;inset:0;display:flex;background:#f9fafb;color:#111827;font-size:13px}
.lp-cc__side{width:200px;flex:none;padding:16px 12px;background:#fff;border-right:1px solid #e5e7eb;display:grid;align-content:start;gap:4px}
.lp-cc__side span{padding:7px 10px;border-radius:8px;color:#374151}
.lp-cc__side .is-on{background:#f3f4f6;font-weight:700;color:#111827}
.lp-cc__main{flex:1;padding:18px 26px;display:flex;flex-direction:column;gap:12px;min-width:0}
.lp-cc__title{display:flex;align-items:center;gap:12px}
.lp-cc__title b{font-size:20px}
.lp-cc__save{margin-left:auto;padding:8px 16px;border-radius:8px;background:#111827;color:#fff;font-weight:700;font-size:12.5px}
.lp-cc__tabs{display:flex;gap:4px;border-bottom:1px solid #e5e7eb}
.lp-cc__tabs span{padding:8px 12px;color:#6b7280;font-size:12.5px;border-bottom:2px solid transparent}
.lp-cc__tabs .is-on{color:#111827;font-weight:700;border-color:#111827}
.lp-cc__panel{padding:16px 18px;border-radius:12px;background:#fff;border:1px solid #e5e7eb;display:grid;gap:12px}
.lp-cc__field{display:grid;gap:5px;font-size:12px;font-weight:600;color:#374151}
.lp-cc__field>span{padding:9px 12px;border-radius:8px;border:1px solid #d1d5db;font-weight:400;color:#111827;font-size:13px;background:#fff}
.lp-cc__field.is-hl>span{border-color:#111827;box-shadow:0 0 0 2px #11182722}
.lp-cc__row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border-radius:10px;border:1px solid #e5e7eb}
.lp-cc__row div{display:grid;gap:2px}
.lp-cc__row small{color:#6b7280;font-size:11.5px}
.lp-tog{display:inline-block;flex:none;width:34px;height:20px;border-radius:999px;background:#d1d5db;position:relative}
.lp-tog::after{content:"";position:absolute;left:3px;top:3px;width:14px;height:14px;border-radius:50%;background:#fff}
.lp-tog.is-on{background:#111827}
.lp-tog.is-on::after{left:17px}
/* GTM */
.lp-gtm{position:absolute;inset:0;display:flex;flex-direction:column;background:#f1f3f4;color:#202124;font-size:13px}
.lp-gtm__top{display:flex;align-items:center;gap:14px;height:52px;padding:0 18px;background:#fff;border-bottom:1px solid #dadce0}
.lp-gtm__top b{font-size:16px;font-weight:500}
.lp-gtm__top .lp-mono{color:#5f6368;font-size:12px}
.lp-gtm__btn{padding:7px 16px;border-radius:4px;background:#1a73e8;color:#fff;font-weight:600;font-size:12.5px}
.lp-gtm__btn.is-ghost{background:#fff;color:#1a73e8;border:1px solid #dadce0}
.lp-gtm__body{flex:1;display:flex;min-height:0}
.lp-gtm__nav{width:190px;flex:none;padding:12px 8px;background:#fff;border-right:1px solid #dadce0;display:grid;align-content:start;gap:2px}
.lp-gtm__nav span{padding:8px 12px;border-radius:0 18px 18px 0;color:#3c4043}
.lp-gtm__nav .is-on{background:#e8f0fe;color:#1967d2;font-weight:600}
.lp-gtm__main{flex:1;padding:18px 22px;min-width:0;position:relative}
.lp-gtm__card{background:#fff;border-radius:8px;box-shadow:0 1px 2px rgba(60,64,67,.3),0 1px 3px 1px rgba(60,64,67,.15)}
.lp-gtm__card>b{display:block;padding:14px 18px;border-bottom:1px solid #e8eaed;font-size:15px;font-weight:500}
.lp-gtm__f{display:grid;gap:5px;padding:10px 18px;font-size:11.5px;color:#5f6368}
.lp-gtm__f>span{padding:8px 0;border-bottom:1px solid #9aa0a6;font-size:13.5px;color:#202124}
.lp-gtm__opt{display:flex;gap:8px;padding:0 18px 12px}
.lp-gtm__opt span{padding:8px 14px;border-radius:6px;border:1px solid #dadce0;font-size:12.5px}
.lp-gtm__opt .is-on{border-color:#1a73e8;background:#e8f0fe;color:#1967d2;font-weight:600}
.lp-gtm__sheet{position:absolute;top:0;right:0;bottom:0;width:640px;background:#f1f3f4;box-shadow:-8px 0 24px rgba(0,0,0,.18);padding:14px 18px;display:grid;align-content:start;gap:12px;z-index:5}
.lp-gtm__sec{background:#fff;border-radius:8px;box-shadow:0 1px 2px rgba(60,64,67,.3);padding:12px 16px;display:grid;gap:8px}
.lp-gtm__sec>small{font-size:11.5px;color:#5f6368;font-weight:600}
.lp-gtm__kv{display:grid;grid-template-columns:150px 1fr;gap:10px;font-size:12.5px;align-items:center}
.lp-gtm__kv span{color:#5f6368}
.lp-gtm__cond{display:flex;gap:6px}
.lp-gtm__cond span{padding:6px 10px;border-radius:4px;border:1px solid #dadce0;background:#fff;font-size:12.5px}
/* Tag Assistant */
.lp-ta{position:absolute;inset:0;display:flex;background:#fff;color:#202124;font-size:12.5px}
.lp-ta__left{width:230px;flex:none;border-right:1px solid #dadce0;padding:10px 0;display:grid;align-content:start}
.lp-ta__left span{display:flex;gap:8px;align-items:center;padding:7px 14px;color:#3c4043}
.lp-ta__left span i{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#e8eaed;font-style:normal;font-size:10px;font-weight:700}
.lp-ta__left .is-on{background:#e8f0fe;color:#1967d2;font-weight:600}
.lp-ta__main{flex:1;padding:14px 18px;display:grid;align-content:start;gap:10px}
.lp-ta__main>small{font-size:11px;font-weight:700;color:#5f6368;text-transform:uppercase;letter-spacing:.05em}
.lp-ta__tag{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;border:1px solid #dadce0}
.lp-ta__tag.is-hl{border-color:#fbbc04;background:#fef7e0}
.lp-ta__tag.is-off{color:#80868b;border-style:dashed}
/* PageSpeed */
.lp-ps{position:absolute;inset:0;background:#fff;color:#202124;padding:20px 30px;display:grid;grid-template-columns:330px 1fr;gap:26px;align-content:start}
.lp-ps__m{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.lp-ps__m div{padding:12px 14px;border-radius:10px;border:1px solid #e8eaed;display:grid;gap:2px}
.lp-ps__m small{font-size:11.5px;color:#5f6368}
.lp-ps__m b{font-size:24px;letter-spacing:-.02em}
.lp-ps__m .is-g b{color:#0b8043}
.lp-ps__m .is-r b{color:#c5221f}
/* hoja de cálculo */
.lp-xl{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff;color:#202124;font-size:12px}
.lp-xl__bar{display:flex;align-items:center;gap:10px;height:34px;padding:0 10px;border-bottom:1px solid #e0e0e0;background:#f8f9fa}
.lp-xl__fx{flex:1;padding:4px 8px;border:1px solid #dadce0;border-radius:4px;background:#fff;font-size:11.5px}
.lp-xl__grid{display:grid;grid-template-columns:30px 260px 96px 64px;font-size:12px}
.lp-xl__grid>span{height:27px;padding:0 8px;display:flex;align-items:center;border-right:1px solid #e8eaed;border-bottom:1px solid #e8eaed;white-space:nowrap;overflow:hidden}
.lp-xl__grid>.is-h{background:#f8f9fa;color:#5f6368;justify-content:center;font-size:10.5px}
.lp-xl__grid>.is-in{background:#fff4cc;justify-content:flex-end;font-weight:600}
.lp-xl__grid>.is-sel{box-shadow:inset 0 0 0 2px #1a73e8}
.lp-xl__tabs{display:flex;gap:2px;padding:0 10px;margin-top:auto;border-top:1px solid #e0e0e0;background:#f8f9fa}
.lp-xl__tabs span{padding:6px 12px;font-size:11px;color:#5f6368}
.lp-xl__tabs .is-on{background:#fff;color:#188038;font-weight:700;border-bottom:2px solid #188038}
.lp-kpi{display:grid;gap:2px;padding:12px 14px;border-radius:12px;background:#fff;box-shadow:0 10px 30px rgba(41,29,112,.12)}
.lp-kpi small{font-size:11.5px;color:#6c6880;font-weight:600}
.lp-kpi b{font-size:26px;letter-spacing:-.03em}
/* errores */
.lp-err{position:absolute;left:90px;right:90px;height:78px;display:grid;grid-template-columns:44px 1fr 40px 1fr;gap:14px;align-items:center;padding:0 18px;border-radius:16px;background:#fff;color:#161326;box-shadow:0 18px 40px rgba(0,0,0,.3)}
.lp-err>i{font-style:normal;font-size:20px;font-weight:800;color:#5b3df0}
.lp-err>div{display:grid;gap:2px}
.lp-err>div b{font-size:15.5px;letter-spacing:-.01em}
.lp-err>div small{font-size:12px;color:#6c6880}
.lp-err>u{text-decoration:none;font-size:20px;color:#8a8597;text-align:center}
/* phone */
.lp-phone{position:absolute;width:250px;height:510px;padding:11px;border-radius:38px;background:#0d0b1c;box-shadow:0 40px 90px rgba(0,0,0,.5),inset 0 0 0 2px #3a3555;z-index:20}
.lp-phone>div{position:relative;width:100%;height:100%;overflow:hidden;border-radius:28px;background:#fff}
.lp-cons{display:grid;gap:6px}
.lp-cons div{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;background:#f7f6fb;font-size:12.5px}
`;

function Style() {
  return <style>{CSS}</style>;
}

/** Fondo de escena con la hoja de estilos del challenge. */
function Stage({ tone = "dark", children, style }: { tone?: "dark" | "soft"; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className={`lp lp--${tone}`} style={style}>
      <Style />
      {children}
    </div>
  );
}

function Head({ t, k, title, at = 0 }: { t: number; k: string; title: ReactNode; at?: number }) {
  return (
    <div className="lp-head" style={rise(inn(t, at, 600), 14)}>
      <small>{k}</small>
      <b>{title}</b>
    </div>
  );
}

function Turn({ t, at, min }: { t: number; at: number; min: number }) {
  const p = inn(t, at, 500);
  if (p <= 0) return null;
  return (
    <div className="lp-turn" style={pop(p)}>
      Tu turno <span>{min} min</span>
    </div>
  );
}

function ExampleTag({ t, x, y, at = 0, label = "Caso de ejemplo · empresa ficticia" }: { t: number; x: number; y: number; at?: number; label?: string }) {
  return (
    <span className="lp-tag" style={{ left: x, top: y, ...pop(inn(t, at, 400)) }}>
      {label}
    </span>
  );
}

/** Marca de herramienta con nuestro trazo: inicial y color, sin logotipos. */
function Mark({ tool, size = 30 }: { tool: string; size?: number }) {
  const M: Record<string, [string, string, string]> = {
    claude: ["#c96442", "#fff", "C"],
    chatgpt: ["#10a37f", "#fff", "G"],
    gemini: ["#4f8cff", "#fff", "G"],
    framer: ["#111", "#fff", "F"],
    webflow: ["#146ef5", "#fff", "W"],
    unbounce: ["#2e6ff2", "#fff", "U"],
    cal: ["#111827", "#fff", "Cal"],
    calendly: ["#006bff", "#fff", "C"],
    tidycal: ["#5e2ced", "#fff", "T"],
    gtm: ["#4285f4", "#fff", "◇"],
    ga: ["#f9ab00", "#fff", "▮"],
    meta: ["#1877f2", "#fff", "∞"],
    plausible: ["#5850ec", "#fff", "P"],
    posthog: ["#f54e00", "#fff", "H"],
    clarity: ["#0078d4", "#fff", "C"],
    netlify: ["#05bdba", "#fff", "N"],
  };
  const [bg, fg, l] = M[tool] ?? ["#5b3df0", "#fff", "?"];
  if (tool === "ga") return <ToolGlyph tool="ga" size={size} />;
  if (tool === "framer") return <ToolGlyph tool="framer" size={size} />;
  if (tool === "meta") return <ToolGlyph tool="meta" size={size} />;
  return (
    <i className="lp-mark" style={{ width: size, height: size, borderRadius: size * 0.28, background: bg, color: fg, fontSize: size * (l.length > 1 ? 0.34 : 0.5) }}>
      {l}
    </i>
  );
}

// ── La landing de ejemplo: «Órbita» ────────────────────────
type OrbProps = {
  color?: string;
  built?: number;
  scroll?: number;
  mobile?: boolean;
  headline?: string;
  name?: string;
  email?: string;
  country?: string;
  checked?: boolean;
  sent?: "no" | "sending" | "ok";
  cut?: number;
  t?: number;
  width?: number;
};

const HEADLINE = "Trabaja desde cualquier país sin miedo a Hacienda";

function Orb({ color = BRAND, built = 1, scroll = 0, mobile, headline = HEADLINE, name, email, country, checked, sent = "no", cut, t = 0, width }: OrbProps) {
  const sk = (i: number) => prog(built, i * 0.11, i * 0.11 + 0.28);
  const cls = (i: number) => (sk(i) < 1 ? " is-skel" : "");
  const op = (i: number) => ({ opacity: 0.25 + sk(i) * 0.75 });
  return (
    <div className={`lp-orb${mobile ? " is-mobile" : ""}`} style={{ width, transform: `translateY(${-scroll}px)` }}>
      <div className="lp-orb__nav">
        <b style={{ color }}>
          <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
            <circle cx="9" cy="9" r="3.4" fill={color} />
            <ellipse cx="9" cy="9" rx="8" ry="3.6" fill="none" stroke={color} strokeWidth="1.3" transform="rotate(-25 9 9)" />
          </svg>
          Órbita
        </b>
        {!mobile && <span>Cómo funciona · Precio · Preguntas</span>}
        <span className="lp-orb__btn is-sm" style={{ background: color }}>
          Diagnóstico gratis
        </span>
      </div>
      <section className={`lp-orb__hero${cls(0)}`} style={op(0)}>
        <div>
          <span className="lp-orb__k" style={{ color }}>
            Para freelancers españoles que trabajan desde otro país
          </span>
          <h1>{headline}</h1>
          <p>En 20 minutos te decimos dónde tienes que tributar y qué tienes que presentar. Gestores colegiados, 100 % online.</p>
          <span className="lp-orb__btn" style={{ background: color }}>
            Quiero mi diagnóstico gratis
          </span>
          <p style={{ marginTop: 6, fontSize: 9.5 }}>Sin compromiso · Respuesta en 24 h laborables</p>
        </div>
        {!mobile && (
          <svg viewBox="0 0 220 220" width="150" height="150" aria-hidden>
            <circle cx="110" cy="110" r="62" fill={color} opacity=".14" />
            <circle cx="110" cy="110" r="44" fill={color} />
            <ellipse cx="110" cy="110" rx="100" ry="34" fill="none" stroke={color} strokeWidth="2" transform="rotate(-24 110 110)" />
            <circle cx={110 + Math.cos(t / 900) * 100} cy={110 + Math.sin(t / 900) * 34} r="7" fill="#ffb547" transform="rotate(-24 110 110)" />
          </svg>
        )}
      </section>
      <section className={cls(1)} style={{ ...op(1), background: "#f6f5fb" }}>
        <h2>¿Te suena alguna?</h2>
        <div className="lp-orb__q">
          <i>«No sé si tengo que tributar en España, aquí o en los dos sitios.»</i>
          <i>«Llevo meses fuera y no he presentado nada.»</i>
          <i>«Cada gestor me dice una cosa distinta.»</i>
        </div>
      </section>
      <section className={cls(2)} style={op(2)}>
        <h2>Te decimos dónde tributar y lo dejamos en regla</h2>
        <div className="lp-orb__cards">
          <div>
            <b>Residencia fiscal clara</b>
            <span>Días, intereses y convenio.</span>
          </div>
          <div>
            <b>Papeles al día</b>
            <span>Modelos y plazos, por ti.</span>
          </div>
          <div>
            <b>Un gestor, siempre</b>
            <span>Responde por escrito.</span>
          </div>
        </div>
        {cut !== undefined && cut < 1.05 && (
          <p
            className="lp-cut"
            style={{ marginTop: 8, opacity: 1 - prog(cut, 0.6, 1), maxHeight: 40 * (1 - prog(cut, 0.6, 1)), overflow: "hidden", backgroundSize: `${Math.min(1, cut / 0.55) * 100}% 2px` }}
          >
            Somos un equipo apasionado comprometido con la excelencia.
          </p>
        )}
      </section>
      <section className={`lp-orb__proof${cls(3)}`} style={op(3)}>
        <div>
          <b>Colegiados</b>
          <span>nº de colegiado visible</span>
        </div>
        <div>
          <b>24 h</b>
          <span>respuesta por escrito</span>
        </div>
        <div>
          <b>20 min</b>
          <span>diagnóstico sin coste</span>
        </div>
      </section>
      <section className={cls(4)} style={op(4)}>
        <h2>Cómo funciona</h2>
        <div className="lp-orb__steps">
          {["Reservas", "Hablamos 20 min", "Recibes tu plan"].map((s, i) => (
            <div key={s}>
              <i style={{ background: color }}>{i + 1}</i>
              {s}
            </div>
          ))}
        </div>
        <p style={{ marginTop: 8 }}>Acompañamiento desde 79 €/mes · precio de ejemplo</p>
      </section>
      <section className={`lp-orb__faq${cls(5)}`} style={op(5)}>
        <h2>Preguntas frecuentes</h2>
        <div>¿El diagnóstico es gratis de verdad? ＋</div>
        <div>Ya tengo gestor en España. ¿Me sirve? ＋</div>
        <div>¿Y si llevo meses sin presentar nada? ＋</div>
      </section>
      <section className={cls(6)} style={{ ...op(6), textAlign: "center", background: `${color}12` }}>
        <h2>Tu diagnóstico, gratis y en 20 minutos</h2>
        <div className="lp-orb__form">
          <label>
            Nombre
            <span>
              {name}
              {name !== undefined && email === undefined && <Caret t={t} />}
            </span>
          </label>
          <label>
            Email
            <span>
              {email}
              {email !== undefined && country === undefined && <Caret t={t} />}
            </span>
          </label>
          <label>
            ¿Desde qué país trabajas?
            <span>{country}</span>
          </label>
          <label className="lp-orb__chk">
            <i className={checked ? "is-on" : undefined} />
            He leído la política de privacidad y acepto que me contactéis sobre mi diagnóstico.
          </label>
          <span className="lp-orb__btn" style={{ background: sent === "ok" ? "#0f9d8a" : color }}>
            {sent === "sending" ? "Enviando…" : sent === "ok" ? "✓ Recibido" : "Quiero mi diagnóstico gratis"}
          </span>
        </div>
      </section>
    </div>
  );
}

/** El calendario de Cal.com incrustado en /gracias. */
function CalEmbed({ t, at = 0, pick }: { t: number; at?: number; pick?: number }) {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const av = [2, 3, 4, 9, 10, 11, 16, 17, 18];
  return (
    <div className="lp-cal" style={rise(inn(t, at, 500), 10)}>
      <div className="lp-cal__info">
        <span>Órbita · ejemplo</span>
        <b>Diagnóstico 20 min</b>
        <span>⏱ 20 min</span>
        <span>🎥 Google Meet</span>
        <span>🌍 Europe/Madrid</span>
      </div>
      <div className="lp-cal__grid">
        {["L", "M", "X", "J", "V", "S", "D"].map((d) => (
          <span key={d} style={{ color: "#6b7280", fontWeight: 700 }}>
            {d}
          </span>
        ))}
        {days.map((d) => (
          <span key={d} className={pick !== undefined && t > pick && d === 10 ? "is-sel" : av.includes(d) ? "is-av" : undefined}>
            {d}
          </span>
        ))}
        {pick !== undefined && t > pick && (
          <div className="lp-cal__slots" style={rise(inn(t, pick, 300), 6)}>
            {["09:30", "10:00", "12:30", "17:00"].map((s, i) => (
              <span key={s} style={i === 1 && t > pick + 1400 ? { background: "#111827", color: "#fff" } : undefined}>
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Thanks({ t, at = 0, pick }: { t: number; at?: number; pick?: number }) {
  return (
    <div className="lp-orb" style={{ padding: "22px 26px" }}>
      <span className="lp-orb__k" style={{ color: BRAND }}>
        Paso 2 de 2
      </span>
      <h1 style={{ fontSize: 24 }}>Recibido. Ahora elige hora para tu diagnóstico.</h1>
      <p>Son 20 minutos por videollamada. Si no ves una hora que te encaje, responde al email que te acabamos de enviar.</p>
      <CalEmbed t={t} at={at} pick={pick} />
    </div>
  );
}

// ══════════════════════════════════════════════════════════
//  OBJETIVO
// ══════════════════════════════════════════════════════════

// ── 01 · Intro ────────────────────────────────────────────
function Intro({ t }: SceneProps) {
  const ring = ease.inOut(prog(t, 600, 7400));
  const C = 2 * Math.PI * 120;
  const words = "Construye tu landing page en 45 minutos".split(" ");
  const out = 1 - prog(t, 8300, 9000);
  return (
    <div className="axr-vs axr-vs--title" style={{ opacity: out }}>
      <div className="axr-vs__glow" style={{ transform: `scale(${1 + Math.sin(t / 900) * 0.04})` }} />
      <svg className="axr-vs__ring" width="300" height="300" viewBox="0 0 300 300" style={pop(inn(t, 0, 700))} aria-hidden>
        <circle cx="150" cy="150" r="120" stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <circle cx="150" cy="150" r="120" stroke="url(#lp-ring)" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - ring)} transform="rotate(-90 150 150)" />
        <defs>
          <linearGradient id="lp-ring" x1="0" x2="1">
            <stop offset="0" stopColor="#8d7dff" />
            <stop offset="1" stopColor="#ff6a4d" />
          </linearGradient>
        </defs>
        <text x="150" y="160" textAnchor="middle" fontSize="88" fontWeight="800" fill="#fff" letterSpacing="-4">
          {Math.round(ring * 45)}
        </text>
        <text x="150" y="200" textAnchor="middle" fontSize="18" fontWeight="600" fill="#b9b2ff" letterSpacing="6">
          MIN
        </text>
      </svg>
      <div className="axr-vs__title-text">
        <span className="axr-vs__eyebrow" style={rise(inn(t, 400))}>
          <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE · PRO
        </span>
        <h1>
          {words.map((w, i) => (
            <span key={i} style={{ ...rise(inn(t, 900 + i * 140, 520), 26), marginRight: "0.24em" }}>
              {w}
            </span>
          ))}
        </h1>
        <div className="axr-vs__pills">
          {["Capta", "Agenda", "Mide"].map((p, i) => (
            <span key={p} style={pop(inn(t, 3800 + i * 380, 500))}>
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── 02 · El resultado ─────────────────────────────────────
function Resultado({ t }: SceneProps) {
  const page = t < 10500 ? "home" : "gracias";
  const scroll = track(t, [
    [0, 0],
    [7000, 0],
    [9800, 900],
  ]);
  const events = [
    { at: 16000, tool: "ga", k: "GA4", v: "generate_lead", s: "evento clave · /gracias" },
    { at: 16800, tool: "meta", k: "Meta", v: "Lead", s: "píxel vía Tag Manager" },
    { at: 17600, tool: "cal", k: "Cal.com", v: "book_appointment", s: "/reserva-confirmada" },
    { at: 18400, tool: "gtm", k: "UTM", v: "facebook / paid_social", s: "utm_content=video_miedo_hacienda" },
    { at: 19200, tool: "gtm", k: "Consentimiento", v: "granted", s: "Consent Mode v2" },
  ];
  return (
    <Stage tone="dark">
      <AppWindow x={40} y={40} w={720} h={560} url={page === "home" ? SITE : `${SITE}/gracias`} style={rise(inn(t, 0, 700), 40)}>
        {page === "home" ? <Orb scroll={scroll} t={t} width={720} /> : <Thanks t={t} at={10600} pick={12600} />}
      </AppWindow>
      <Spot t={t} at={5500} until={7000} x={60} y={130} w={430} h={110} />
      <ExampleTag t={t} x={56} y={612} />
      <div style={{ position: "absolute", left: 800, top: 60, width: 440, display: "grid", gap: 12 }}>
        <div style={{ ...rise(inn(t, 15600, 500)), fontSize: 13, fontWeight: 800, letterSpacing: ".1em", color: "#b9b2ff", textTransform: "uppercase" }}>Lo que se mide</div>
        {events.map((e) => (
          <div key={e.v} className="lp-card" style={{ position: "relative", display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", ...pop(inn(t, e.at, 450)) }}>
            <Mark tool={e.tool} size={30} />
            <span style={{ display: "grid", flex: 1 }}>
              <small style={{ color: "#6c6880", fontSize: 11.5, fontWeight: 700 }}>{e.k}</small>
              <b className="lp-mono" style={{ fontSize: 14 }}>
                {e.v}
              </b>
              <small style={{ color: "#6c6880", fontSize: 11.5 }}>{e.s}</small>
            </span>
            <span className="lp-chip is-ok">✓</span>
          </div>
        ))}
      </div>
      {t < 10500 && (
        <div className="lp-card" style={{ left: 800, top: 120, width: 400, padding: "16px 18px", opacity: window_(t, 1200, 10300), display: "grid", gap: 8 }}>
          <small style={{ fontSize: 12, fontWeight: 800, color: BRAND, letterSpacing: ".08em", textTransform: "uppercase" }}>El recorrido</small>
          {["Anuncio con UTM", "Landing de 7 bloques", "Formulario de 3 campos", "/gracias + calendario", "/reserva-confirmada"].map((s, i) => (
            <div key={s} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, ...rise(inn(t, 1600 + i * 500, 400), 8) }}>
              <i className="lp-mark" style={{ width: 24, height: 24, borderRadius: 12, background: i < 2 ? BRAND : "#ece9fb", color: i < 2 ? "#fff" : BRAND, fontSize: 12 }}>
                {i + 1}
              </i>
              {s}
            </div>
          ))}
        </div>
      )}
    </Stage>
  );
}

// ── 03 · La comparativa de herramientas ───────────────────
const CMP = [
  {
    job: "Copy y mensaje",
    at: 5000,
    pick: { tool: "claude", name: "Claude", plan: "Gratis · Pro 20 $/mes", why: "Proyectos con brief y reglas fijas; respeta instrucciones largas" },
    alts: [
      { tool: "chatgpt", name: "ChatGPT", plan: "Gratis · Plus 20 $/mes", why: "GPTs y búsqueda web" },
      { tool: "gemini", name: "Gemini", plan: "Gratis · AI Pro 19,99 $", why: "Integrado con Docs" },
    ],
  },
  {
    job: "Construir y publicar",
    at: 11000,
    pick: { tool: "framer", name: "Framer", plan: "Free · Basic 10 $/mes", why: "IA que genera la página, formularios y Cookie Banner nativos" },
    alts: [
      { tool: "webflow", name: "Webflow", plan: "Starter gratis · Basic 15 $", why: "Más CMS, más curva" },
      { tool: "unbounce", name: "Unbounce", plan: "Desde 29 $/mes", why: "A/B testing, de pago" },
    ],
  },
  {
    job: "Agendar la llamada",
    at: 17000,
    pick: { tool: "cal", name: "Cal.com", plan: "Gratis para siempre", why: "Varios tipos de evento, webhooks y redirección al reservar" },
    alts: [
      { tool: "calendly", name: "Calendly", plan: "Free: 1 tipo de evento", why: "El más conocido" },
      { tool: "tidycal", name: "TidyCal", plan: "29 $ pago único", why: "Sin cuota mensual" },
    ],
  },
  {
    job: "Medir con consentimiento",
    at: 23000,
    pick: { tool: "gtm", name: "Tag Manager + GA4", plan: "Gratis", why: "GA4, píxel de Meta y Consent Mode v2 en un contenedor" },
    alts: [
      { tool: "plausible", name: "Plausible", plan: "9 $/mes · 30 días", why: "Sin cookies; no alimenta anuncios" },
      { tool: "posthog", name: "PostHog", plan: "Gratis hasta 1 M eventos", why: "Producto y grabaciones" },
    ],
  },
];

function Herramientas({ t }: SceneProps) {
  return (
    <Stage tone="dark">
      <Head t={t} k="Comparativa · comprobada el 2 de diciembre de 2026" title="3 opciones por trabajo. Usamos la marcada." />
      <div className="lp-cmp">
        <div className="lp-cmp__row" style={{ ...rise(inn(t, 1200, 500), 8), fontSize: 11, fontWeight: 800, letterSpacing: ".08em", textTransform: "uppercase", color: "#b9b2ff" }}>
          <span style={{ paddingLeft: 14 }}>Trabajo</span>
          <span style={{ paddingLeft: 14 }}>La elegida</span>
          <span style={{ paddingLeft: 14 }}>Alternativa 1</span>
          <span style={{ paddingLeft: 14 }}>Alternativa 2</span>
        </div>
        {CMP.map((r, i) => {
          const p = inn(t, r.at - 3600 + i * 0, 500);
          const on = t > r.at;
          return (
            <div key={r.job} className="lp-cmp__row" style={rise(p, 14)}>
              <div className="lp-cmp__job">
                <small>Trabajo {i + 1}</small>
                <b>{r.job}</b>
              </div>
              <div className={`lp-cmp__opt${on ? " is-pick" : ""}`}>
                {on && <span className="lp-cmp__badge" style={pop(inn(t, r.at, 400))}>Elegida</span>}
                <b>
                  <Mark tool={r.pick.tool} size={24} /> {r.pick.name}
                </b>
                <span>{r.pick.why}</span>
                <em>{r.pick.plan}</em>
              </div>
              {r.alts.map((a) => (
                <div key={a.name} className="lp-cmp__opt is-alt" style={{ opacity: on ? 0.72 : 1 }}>
                  <b>
                    <Mark tool={a.tool} size={22} /> {a.name}
                  </b>
                  <span>{a.why}</span>
                  <em style={{ color: "#55516a" }}>{a.plan}</em>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  PREPARACIÓN
// ══════════════════════════════════════════════════════════

// ── 04 · Enlaces y cuentas ────────────────────────────────
const LINKS = [
  { tool: "claude", name: "Claude", url: "claude.ai/login", what: "Cuenta con tu email de trabajo", plan: "Gratis", at: 5000 },
  { tool: "framer", name: "Framer", url: "framer.com/signup", what: "Plan Free; Basic si usas dominio propio", plan: "Free · 10 $/mes", at: 6800 },
  { tool: "cal", name: "Cal.com", url: "app.cal.com/signup", what: "Conecta Google Calendar al registrarte", plan: "Gratis", at: 9500 },
  { tool: "gtm", name: "Tag Manager", url: "tagmanager.google.com/#/admin/accounts/create", what: "Cuenta + contenedor Web", plan: "Gratis", at: 15000 },
  { tool: "ga", name: "Google Analytics", url: "analytics.google.com/analytics/web/provision", what: "Propiedad + flujo web, misma cuenta", plan: "Gratis", at: 16800 },
  { tool: "meta", name: "Meta · Eventos", url: "business.facebook.com/events_manager2/overview", what: "Solo si harás anuncios en Meta", plan: "Gratis", at: 19500 },
];

function Cuentas({ t }: SceneProps) {
  return (
    <Stage tone="soft">
      <Head t={t} k="Preparación · enlaces y cuentas" title="Abre esto antes de empezar" />
      <div className="lp-links">
        {LINKS.map((l, i) => {
          const done = t > l.at + 600;
          return (
            <div key={l.name} className={`lp-link${done ? " is-done" : ""}`} style={rise(inn(t, 600 + i * 260, 450), 12)}>
              <Mark tool={l.tool} size={34} />
              <b>{l.name}</b>
              <span className="lp-mono">{l.url}</span>
              <small>{l.what}</small>
              <span className="lp-ok">{done ? "✓" : ""}</span>
            </div>
          );
        })}
      </div>
      <Spot t={t} at={9500} until={13500} x={110} y={258} w={1060} h={58} r={14} />
      <Toast t={t} at={22500} until={26000} x={430} y={620}>
        Todos los enlaces exactos, debajo del vídeo
      </Toast>
      <Cursor
        t={t}
        path={[
          [1500, [900, 640]],
          [4800, [1150, 150]],
          [6600, [1150, 214]],
          [9300, [1150, 280]],
          [14800, [1150, 345]],
          [16600, [1150, 410]],
          [19300, [1150, 474]],
          [21000, [900, 560]],
        ]}
        clicks={[5000, 6800, 9500, 15000, 16800, 19500]}
      />
    </Stage>
  );
}

// ── 05 · El kit de descargables ───────────────────────────
const KIT = [
  { ext: "DOCX", c: "#185abd", name: "Framework de copy", file: "framework-copy-landing.docx", d: "Brief, mapa de mensaje, 7 bloques con ejemplos bien/mal, fórmulas de titular.", use: "Paso 1 · brief", at: 4500 },
  { ext: "MD", c: "#c96442", name: "5 prompts para Claude", file: "prompts-copy-landing.md", d: "Instrucciones de proyecto y la cadena: mapa, bloques, titulares, Framer, auditoría.", use: "Paso 2 · copy", at: 5600 },
  { ext: "ZIP", c: "#05bdba", name: "Plantilla web", file: "plantilla-landing-orbita.zip", d: "index + gracias + CSS + JS con UTM, Consent Mode y dataLayer. Para Netlify Drop.", use: "Paso 3 · alternativa", at: 9000 },
  { ext: "XLSX", c: "#188038", name: "Plan de medición y embudo", file: "plan-medicion-y-embudo.xlsx", d: "Etiquetas de GTM, UTM, embudo con CPL y CAC, escenarios, QA.", use: "Pasos 5 y 7", at: 12500 },
  { ext: "PDF", c: "#c5221f", name: "Checklist de lanzamiento", file: "checklist-lanzamiento-landing.pdf", d: "36 comprobaciones antes de meter un euro en anuncios.", use: "Antes de lanzar", at: 13600 },
];

function Kit({ t }: SceneProps) {
  return (
    <Stage tone="dark">
      <Head t={t} k="Preparación · el kit del challenge" title="5 archivos de verdad. Los usarás todos." />
      {KIT.map((f, i) => (
        <div key={f.file} className="lp-file" style={{ left: 50 + i * 238, ...pop(inn(t, f.at - 3200, 500)), boxShadow: t > f.at ? "0 0 0 3px #ffb547, 0 24px 60px rgba(0,0,0,.35)" : undefined }}>
          <span className="lp-file__ico" style={{ background: f.c }}>
            {f.ext}
          </span>
          <b>{f.name}</b>
          <span className="lp-file__name lp-mono">{f.file}</span>
          <small>{f.d}</small>
          <span className="lp-file__use">↳ {f.use}</span>
        </div>
      ))}
    </Stage>
  );
}

// ── 06 · El brief ─────────────────────────────────────────
function Brief({ t }: SceneProps) {
  const lines = BRIEF_EXAMPLE.split("\n").map((l) => {
    const [k, ...v] = l.split(":");
    return { k, v: v.join(":").trim() };
  });
  const starts = [900, 2300, 3700, 5300, 8000, 11200, 13400, 15400];
  return (
    <Stage tone="soft">
      <AppWindow x={70} y={30} w={1140} h={596} url="framework-copy-landing.docx" style={rise(inn(t, 0, 600), 30)}>
        <div className="lp-doc">
          <div className="lp-doc__bar">
            <b>Documento</b>
            <span>Archivo</span>
            <span>Inicio</span>
            <span>Insertar</span>
            <span>Revisar</span>
            <span style={{ marginLeft: "auto" }}>Guardado ✓</span>
          </div>
          <div className="lp-doc__page">
            <h3>1. El brief de 8 líneas</h3>
            <p>Sin brief, la IA escribe para cualquiera. Una frase por línea. Caso de ejemplo: Órbita (ficticia).</p>
            <div className="lp-brief">
              <div>
                <b>Línea</b>
                <span>Tu negocio</span>
              </div>
              {lines.map((l, i) => {
                const txt = typed(l.v, t, starts[i], 52);
                const active = t >= starts[i] && !typingDone(l.v, t, starts[i], 52);
                return (
                  <div key={l.k}>
                    <b>{l.k}</b>
                    <span>
                      {txt}
                      {active && <Caret t={t} color={BRAND} />}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </AppWindow>
      <Spot t={t} at={5000} until={10600} x={252} y={384} w={776} h={36} r={6} />
      <Spot t={t} at={11000} until={16400} x={252} y={464} w={776} h={36} r={6} />
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 17000, 500)), left: 880, bottom: 140 }}>
        <b>Regla</b>
        Si una línea no te sale, ésa es la que más trabajo necesita.
      </div>
      <Turn t={t} at={21000} min={4} />
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  WORKSHOP · Claude
// ══════════════════════════════════════════════════════════
function ClaudeShell({ children, top, active = "Projects" }: { children: ReactNode; top?: ReactNode; active?: string }) {
  return (
    <div className="lp-cl">
      <aside className="lp-cl__side">
        <span className="lp-cl__new">
          <i>＋</i> New chat
        </span>
        <span className={active === "Chats" ? "is-on" : undefined}>Chats</span>
        <span className={active === "Projects" ? "is-on" : undefined}>Projects</span>
        <small>Recientes</small>
        <span>Landing · Órbita</span>
        <span style={{ color: "#8a8574" }}>Ideas de contenido</span>
      </aside>
      <div className="lp-cl__main">
        <div className="lp-cl__top">{top}</div>
        {children}
      </div>
    </div>
  );
}

function ClaudeInput({ t, text, at, until, cps = 40 }: { t: number; text: string; at: number; until: number; cps?: number }) {
  const typing = t >= at && t < until;
  const txt = typing ? typed(text, t, at, cps) : "";
  return (
    <div className={`lp-cl__input${typing ? " is-focus" : ""}`}>
      {txt ? (
        <span style={{ whiteSpace: "pre-wrap" }}>
          {txt.length > 210 ? `…${txt.slice(-210)}` : txt}
          <Caret t={t} color="#c96442" />
        </span>
      ) : (
        <span className="lp-cl__ph">Reply to Claude…</span>
      )}
      <span className="lp-cl__foot">
        <span>＋ · Landing · Órbita</span>
        <span className="lp-cl__send">↑</span>
      </span>
    </div>
  );
}

// ── 07 · El proyecto de Claude ────────────────────────────
function ClaudeProyecto({ t }: SceneProps) {
  const modal = t > 5200 && t < 11200;
  const sys = PROMPT_SYSTEM;
  const f1 = prog(t, 11800, 13600);
  const f2 = prog(t, 16800, 18400);
  return (
    <Stage tone="dark">
      <AppWindow x={70} y={30} w={1140} h={596} url="claude.ai/project/landing-orbita" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell top={<b>Projects › Landing · Órbita</b>}>
          <div className="lp-cl__proj">
            <div style={{ display: "grid", alignContent: "start", gap: 14 }}>
              <div>
                <h2>Landing · Órbita</h2>
                <small style={{ color: "#8a8574" }}>Copy de la landing de 7 bloques · caso de ejemplo</small>
              </div>
              <ClaudeInput t={t} text="" at={0} until={0} />
              <div style={{ color: "#8a8574", fontSize: 12.5 }}>Los chats de este proyecto leen las instrucciones y los archivos de la derecha.</div>
            </div>
            <div style={{ display: "grid", alignContent: "start", gap: 12 }}>
              <div className="lp-cl__box" style={{ boxShadow: t > 4600 && t < 5400 ? "0 0 0 2px #c96442" : undefined }}>
                <b>Instructions</b>
                <small>{t > 11200 ? "Eres copywriter senior de respuesta directa especializado en…" : "Set project instructions"}</small>
              </div>
              <div className="lp-cl__box">
                <b>Files</b>
                <small>Brief, emails de clientes, ejemplos</small>
                {f1 > 0 && (
                  <div className="lp-cl__filerow" style={rise(inn(t, 11800, 300), 6)}>
                    <i style={{ background: "#185abd" }}>DOC</i>
                    <span style={{ flex: 1 }}>framework-copy-landing.docx</span>
                    <small style={{ margin: 0 }}>{f1 < 1 ? `${Math.round(f1 * 100)} %` : "✓"}</small>
                  </div>
                )}
                {f2 > 0 && (
                  <div className="lp-cl__filerow" style={rise(inn(t, 16800, 300), 6)}>
                    <i style={{ background: "#6b6656" }}>TXT</i>
                    <span style={{ flex: 1 }}>emails-clientes-anonimizados.txt</span>
                    <small style={{ margin: 0 }}>{f2 < 1 ? `${Math.round(f2 * 100)} %` : "✓"}</small>
                  </div>
                )}
              </div>
              {t > 18800 && (
                <div className="lp-cl__box" style={{ ...rise(inn(t, 18800, 400), 6), background: "#fdecea", borderColor: "#f3c1bb" }}>
                  <b style={{ color: "#b3261e" }}>Antes de subir emails</b>
                  <small>Borra nombres, emails y teléfonos. Solo las frases del cliente.</small>
                </div>
              )}
            </div>
          </div>
          {modal && (
            <div className="lp-cl__modal" style={pop(inn(t, 5200, 350))}>
              <b>Set project instructions</b>
              <small style={{ color: "#8a8574" }}>Pega aquí el bloque «Instrucciones del proyecto» de prompts-copy-landing.md</small>
              <div className="lp-cl__area">{typed(sys, t, 6200, 260)}</div>
              <span className="lp-cl__btn">Save instructions</span>
            </div>
          )}
        </ClaudeShell>
      </AppWindow>
      <Keys t={t} at={6000} label="⌘ V" x={640} y={600} />
      <Toast t={t} at={13700} until={16000} x={830} y={600} tone="ok">
        ✓ Archivo añadido al proyecto
      </Toast>
      <Cursor
        t={t}
        path={[
          [800, [700, 600]],
          [4600, [1000, 160]],
          [6000, [640, 380]],
          [10600, [1060, 560]],
          [11400, [1000, 300]],
          [16400, [1000, 300]],
          [20000, [900, 500]],
        ]}
        clicks={[4800, 10800, 11600, 16600]}
      />
    </Stage>
  );
}

// ── 08 · El mapa de mensaje ───────────────────────────────
const MAPA = [
  ["Cliente ideal", "Freelancer español que pasa más de 3 meses fuera y quiere trabajar tranquilo", 6000],
  ["Dolor principal", "«No sé si tengo que tributar aquí o en España»", 7400],
  ["Dolores 2 y 3", "Miedo a una carta de Hacienda · gestores que se contradicen", 8800],
  ["Promesa", "Trabaja desde cualquier país sin miedo a Hacienda", 10000],
  ["Mecanismo", "Diagnóstico de residencia fiscal en 20 min con gestor colegiado", 11000],
  ["Objeciones", "1 Es caro · 2 Ya tengo gestor · 3 Llego tarde · 4 ¿Es para mí? · 5 ¿Me vais a llamar sin parar?", 12000],
  ["Prueba disponible", "Colegiación con nº visible · respuesta escrita en 24 h · proceso por escrito", 16000],
  ["Prueba que falta", "Testimonios con permiso por escrito", 18000],
] as const;

function ClaudeMapa({ t }: SceneProps) {
  const sent = t > 5000;
  return (
    <Stage tone="dark">
      <Camera
        t={t}
        keys={[
          [0, [640, 360, 1]],
          [11500, [640, 360, 1]],
          [12800, [700, 420, 1.3]],
          [17400, [700, 420, 1.3]],
          [18400, [700, 470, 1.3]],
          [24000, [640, 360, 1]],
        ]}
      >
        <AppWindow x={70} y={30} w={1140} h={596} url="claude.ai/chat · Landing · Órbita" style={rise(inn(t, 0, 600), 30)}>
          <ClaudeShell active="Chats" top={<><b>Mapa de mensaje</b><span>· Landing · Órbita</span></>}>
            <div className="lp-cl__thread">
              {sent && (
                <>
                  <div className="lp-cl__user" style={rise(inn(t, 5100, 300))}>
                    Antes de escribir la landing, hazme el mapa de mensaje a partir del brief… Devuélvelo en una tabla: Elemento | Contenido.
                  </div>
                  <div className="lp-cl__ans" style={rise(inn(t, 5600, 300))}>
                    <p style={{ margin: "0 0 8px" }}>{typed("Aquí tienes el mapa de mensaje de Órbita. He marcado la prueba que falta.", t, 5600, 70)}</p>
                    <div className="lp-cl__map">
                      <div>
                        <span>Elemento</span>
                        <span>Contenido</span>
                      </div>
                      {MAPA.map(([k, v, at]) =>
                        t < at ? null : (
                          <div key={k} style={rise(inn(t, at, 300), 6)}>
                            <b>{k}</b>
                            <span>
                              {k === "Prueba que falta" ? <span className="lp-miss">[FALTA PRUEBA]</span> : null} {typed(v, t, at, 110)}
                            </span>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
            <ClaudeInput t={t} text="Prompt 1 · Antes de escribir la landing, hazme el mapa de mensaje a partir del brief: cliente ideal, dolores, promesa, mecanismo, 5 objeciones, prueba disponible y la que falta…" at={900} until={4900} cps={48} />
          </ClaudeShell>
        </AppWindow>
      </Camera>
    </Stage>
  );
}

// ── 09 · Los 7 bloques ────────────────────────────────────
const BLOQUES = [
  ["1 · Hero", HEADLINE, "En 20 minutos te decimos dónde tributar y qué presentar.", "Quiero mi diagnóstico gratis", "Foto real del equipo o ilustración, no stock"],
  ["2 · Problema", "¿Te suena alguna?", "3 frases literales de clientes, entre comillas.", "", "Tarjetas con comillas"],
  ["3 · Solución", "Te decimos dónde tributar y lo dejamos en regla", "Residencia clara · Papeles al día · Un gestor siempre.", "", "3 tarjetas con icono"],
  ["4 · Prueba", "Por qué confiar", "Colegiados · 24 h · 20 min. [FALTA PRUEBA] testimonios.", "", "Cifras grandes, fuente visible"],
  ["5 · Cómo funciona", "Tres pasos, sin papeleo", "Reservas · Hablamos 20 min · Recibes tu plan. Desde 79 €/mes.", "", "Pasos numerados"],
  ["6 · Preguntas", "Preguntas frecuentes", "¿Es gratis? · Ya tengo gestor · Llevo meses sin presentar.", "", "Acordeón"],
  ["7 · CTA + formulario", "Tu diagnóstico, gratis y en 20 minutos", "Nombre · Email · País · casilla de privacidad sin marcar.", "Quiero mi diagnóstico gratis", "Fondo con el color de marca al 8 %"],
] as const;

function ClaudeBloques({ t }: SceneProps) {
  const sent = t > 4600;
  const cut = prog(t, 19000, 22000);
  return (
    <Stage tone="dark">
      <AppWindow x={70} y={30} w={1140} h={596} url="claude.ai/chat · Landing · Órbita" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell active="Chats" top={<><b>Mapa de mensaje</b><span>· Landing · Órbita</span></>}>
          <div className="lp-cl__thread" style={{ gap: 8, paddingTop: 12 }}>
            {sent && (
              <>
                {t < 5600 && (
                  <div className="lp-cl__user" style={rise(inn(t, 4700, 300))}>
                    Con el mapa de mensaje, escribe la landing en 7 bloques…
                  </div>
                )}
                <div className="lp-blocks">
                  {BLOQUES.map(([k, h, x, btn, note], i) => {
                    const at = 5600 + i * 900;
                    if (t < at) return null;
                    return (
                      <div key={k} className="lp-block" style={{ ...rise(inn(t, at, 300), 6), gridColumn: i === 6 ? "1 / -1" : undefined, boxShadow: i === 6 && t > 12000 && t < 17800 ? "0 0 0 3px #ffb547" : undefined }}>
                        <b>{k}</b>
                        <strong>{h}</strong>
                        <span>
                          {x}
                          {i === 2 && cut < 1 && (
                            <span className="lp-cut" style={{ marginLeft: 4, color: "#8a8574", backgroundSize: `${Math.min(1, cut / 0.6) * 100}% 2px`, opacity: 1 - prog(cut, 0.7, 1) }}>
                              Somos un equipo apasionado comprometido con la excelencia.
                            </span>
                          )}
                        </span>
                        {btn && <em>{btn}</em>}
                        <u>Diseño: {note}</u>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
          <ClaudeInput t={t} text="Prompt 2 · Con el mapa de mensaje, escribe la landing en 7 bloques: hero, problema, solución, prueba, cómo funciona, preguntas y CTA…" at={800} until={4500} cps={44} />
        </ClaudeShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 18600, 500)), left: 40, bottom: 110 }}>
        <b>Regla</b>
        Un mensaje por sección. Si dudas, quítalo.
      </div>
    </Stage>
  );
}

// ── 10 · Titulares puntuados ──────────────────────────────
const TITULARES = [
  ["A", HEADLINE, 5, 4, 4, 4],
  ["A", "Factura desde fuera sin sustos fiscales", 4, 3, 4, 3],
  ["B", "Para freelancers que quieren tributar bien desde fuera", 5, 4, 3, 4],
  ["B", "Para nómadas que no quieren cartas de Hacienda", 4, 3, 3, 3],
  ["C", "¿Sigues sin saber dónde tienes que tributar?", 4, 4, 3, 4],
  ["C", "¿Te da miedo abrir el buzón de Hacienda?", 3, 2, 3, 3],
  ["D", "Tu residencia fiscal, clara en 20 minutos", 4, 5, 4, 3],
  ["D", "Diagnóstico fiscal internacional en 20 minutos", 4, 4, 2, 4],
] as const;

function ClaudeTitulares({ t }: SceneProps) {
  const rows = TITULARES.map((r, i) => ({ r, i, total: r[2] + r[3] + r[4] + r[5] }));
  const sorted = [...rows].sort((a, b) => b.total - a.total || a.i - b.i);
  const sortP = ease.inOut(prog(t, 11200, 12800));
  const crit = ["Claridad", "Especif.", "Beneficio", "Credib."];
  const pulse = (k: number) => t > 5500 + k * 1200 && t < 6700 + k * 1200;
  return (
    <Stage tone="dark">
      <AppWindow x={70} y={30} w={1140} h={596} url="claude.ai/chat · Landing · Órbita" style={rise(inn(t, 0, 600), 30)}>
        <ClaudeShell active="Chats" top={<><b>Titulares</b><span>· Landing · Órbita</span></>}>
          <div className="lp-cl__thread">
            <div className="lp-cl__user">Dame 8 titulares alternativos para el hero, 2 por cada fórmula… Puntúa cada uno de 1 a 5 y suma el total.</div>
            <div className="lp-score" style={{ height: 38 * 9 + 2 }}>
              <div className="lp-score__row is-th">
                <span>F.</span>
                <span>Titular</span>
                {crit.map((c, k) => (
                  <span key={c} className={pulse(k) ? "is-pulse" : undefined}>
                    {c}
                  </span>
                ))}
                <span>Total</span>
              </div>
              {rows.map(({ r, i, total }) => {
                const target = sorted.findIndex((s) => s.i === i);
                const y = 38 + 38 * (i + (target - i) * sortP);
                const show = inn(t, 1000 + i * 420, 300);
                const win = t > 16000 && i === 0;
                return (
                  <div key={i} className={`lp-score__row${win ? " is-win" : ""}`} style={{ top: y, opacity: show }}>
                    <span style={{ color: "#c96442", fontWeight: 800 }}>{r[0]}</span>
                    <span>{r[1]}</span>
                    {[r[2], r[3], r[4], r[5]].map((v, k) => (
                      <span key={k} style={{ color: pulse(k) ? "#c96442" : undefined, fontWeight: pulse(k) ? 800 : 400 }}>
                        {v}
                      </span>
                    ))}
                    <b>{total}</b>
                  </div>
                );
              })}
            </div>
            {t > 16400 && (
              <div className="lp-cl__ans" style={rise(inn(t, 16400, 400))}>
                <b>Recomendación:</b> «{HEADLINE}» (17/20). Es el único que nombra el resultado y quita el miedo en menos de 10 palabras.
              </div>
            )}
          </div>
        </ClaudeShell>
      </AppWindow>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 11000, 500)), left: 40, bottom: 110, opacity: t > 16000 ? 0 : undefined }}>
        <b>Regla</b>
        Gana el de más puntos, no el más ingenioso.
      </div>
      <Turn t={t} at={21000} min={8} />
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  WORKSHOP · Framer
// ══════════════════════════════════════════════════════════
function FramerShell({
  children,
  right,
  left,
  bp = 0,
  publish,
  title = "Órbita — Home",
}: {
  children: ReactNode;
  right?: ReactNode;
  left?: ReactNode;
  bp?: number;
  publish?: boolean;
  title?: string;
}) {
  return (
    <div className="lp-fr">
      <div className="lp-fr__top">
        <ToolGlyph tool="framer" size={18} />
        <span>Insert</span>
        <span>Layout</span>
        <span>Text</span>
        <span>CMS</span>
        <div className="lp-fr__bp">
          {["Desktop 1200", "Tablet 810", "Phone 390"].map((b, i) => (
            <span key={b} className={bp === i ? "is-on" : undefined}>
              {b}
            </span>
          ))}
        </div>
        <span style={{ color: "#d0d0d5" }}>{title}</span>
        <span>⚙</span>
        <span className="lp-fr__pub" style={{ transform: publish ? "scale(.92)" : undefined }}>
          Publish
        </span>
      </div>
      <div className="lp-fr__body">
        <div className="lp-fr__left">{left ?? <FramerLayers />}</div>
        <div className="lp-fr__canvas">{children}</div>
        <div className="lp-fr__right">{right}</div>
      </div>
    </div>
  );
}

function FramerLayers({ upto = 7, pages = ["Home"], on = "Home" }: { upto?: number; pages?: string[]; on?: string }) {
  const L = ["Navigation", "Hero", "Problema", "Solución", "Prueba", "Cómo funciona", "Preguntas", "CTA · Form"];
  return (
    <>
      <small>Pages</small>
      {pages.map((p) => (
        <span key={p} className={p === on ? "is-on" : undefined}>
          ▸ {p}
        </span>
      ))}
      <small>Layers</small>
      {L.slice(0, upto + 1).map((l) => (
        <span key={l}>▢ {l}</span>
      ))}
    </>
  );
}

function Prop({ k, v, hl, children }: { k: string; v?: ReactNode; hl?: boolean; children?: ReactNode }) {
  return (
    <div className={`lp-fr__prop${hl ? " is-hl" : ""}`}>
      <span>{k}</span>
      {children ?? <b>{v}</b>}
    </div>
  );
}

/** El lienzo con la página dentro, a escala. */
function Frame({ w, h, scale, children, label }: { w: number; h: number; scale: number; children: ReactNode; label?: string }) {
  return (
    <div className="lp-fr__frame" style={{ width: w * scale, height: h * scale, marginLeft: -(w * scale) / 2 }}>
      {label && <small>{label}</small>}
      <div style={{ width: w, transform: `scale(${scale})`, transformOrigin: "0 0" }}>{children}</div>
    </div>
  );
}

// ── 11 · Generar la página con la IA de Framer ────────────
const FRAMER_PROMPT = `Landing page de una sola página para Órbita, asesoría fiscal online para nómadas digitales, en español.
Estilo: limpio, mucho aire, tipografía sans, color principal #5B3DF0.
7 secciones en este orden, con estos titulares y textos exactos:
1 Hero: «${HEADLINE}» · botón «Quiero mi diagnóstico gratis»
2 Problema: «¿Te suena alguna?» …
Última sección: formulario con Nombre, Email y País.`;

function FramerAi({ t }: SceneProps) {
  const built = prog(t, 11600, 17000);
  const showAi = t > 1600 && t < 11600;
  return (
    <Stage tone="dark">
      <AppWindow x={50} y={30} w={1180} h={600} url="framer.com/projects/orbita" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell
          left={<FramerLayers upto={Math.round(built * 7)} />}
          right={
            <>
              <small>Page</small>
              <Prop k="Sections" v={built > 0 ? `${Math.round(built * 7)} / 7` : "—"} />
              <Prop k="Breakpoints" v={built >= 1 ? "3" : "—"} />
              <Prop k="Color" v={<><i className="lp-fr__sw" style={{ background: BRAND }} />#5B3DF0</>} />
              <small>AI</small>
              <Prop k="Plan" v="Free" />
            </>
          }
        >
          {t > 11600 ? (
            <Frame w={720} h={1500} scale={0.62} label="Desktop · 1200">
              <Orb built={built} t={t} width={720} />
            </Frame>
          ) : (
            <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "#77777e" }}>Lienzo vacío</div>
          )}
          {built > 0 && built < 1 && (
            <div style={{ position: "absolute", left: 0, right: 0, top: 30 + built * 380, height: 60, background: "linear-gradient(transparent, rgba(10,132,255,.25), transparent)", display: "grid", placeItems: "center" }}>
              <span className="lp-chip" style={{ background: "#0a84ff", color: "#fff" }}>
                Generando sección {Math.min(7, Math.floor(built * 7) + 1)}…
              </span>
            </div>
          )}
        </FramerShell>
        {showAi && (
          <div className="lp-fr__modal" style={{ left: 250, top: 80, width: 640, ...pop(inn(t, 1600, 400)) }}>
            <b>
              Start with AI <span style={{ color: "#b28cff" }}>· describe tu página</span>
            </b>
            <div className="lp-fr__area" style={{ minHeight: 230, boxShadow: t > 5000 ? "0 0 0 2px #0a84ff66" : undefined }}>
              {t < 5000 ? <span style={{ color: "#77777e" }}>Una landing para…</span> : typed(FRAMER_PROMPT, t, 5000, 95)}
              {t > 5000 && t < 10600 && <Caret t={t} color="#0a84ff" />}
            </div>
            <span className="lp-fr__go" style={{ transform: t > 11000 && t < 11300 ? "scale(.92)" : undefined }}>
              Generate
            </span>
          </div>
        )}
      </AppWindow>
      <Keys t={t} at={5000} label="⌘ V" x={640} y={600} />
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 17600, 500)), left: 40, bottom: 110 }}>
        <b>Regla</b>
        No tiene que salir perfecta. Tiene que salir entera, con tus textos.
      </div>
      <Cursor
        t={t}
        path={[
          [400, [640, 600]],
          [1400, [140, 52]],
          [4600, [560, 300]],
          [10600, [560, 300]],
          [11000, [356, 438]],
          [14000, [800, 500]],
        ]}
        clicks={[1500, 4800, 11100]}
      />
    </Stage>
  );
}

// ── 12 · Estilo de color y móvil ──────────────────────────
function FramerEstilo({ t }: SceneProps) {
  const color = t > 7200 && t < 10200 ? TEAL : BRAND;
  const bp = t > 12200 ? 2 : 0;
  return (
    <Stage tone="dark">
      <AppWindow x={50} y={30} w={1180} h={600} url="framer.com/projects/orbita" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell
          bp={bp}
          right={
            <>
              <small>Color styles</small>
              <Prop k="Marca" hl={t > 1500 && t < 11000}>
                <b>
                  <i className="lp-fr__sw" style={{ background: color }} />
                  {color === TEAL ? "#0F7B6C" : "#5B3DF0"}
                </b>
              </Prop>
              <Prop k="Texto" v={<><i className="lp-fr__sw" style={{ background: "#161326" }} />#161326</>} />
              <Prop k="Fondo suave" v={<><i className="lp-fr__sw" style={{ background: "#F6F5FB", border: "1px solid #444" }} />#F6F5FB</>} />
              <small>Usado en</small>
              <Prop k="Botones" v="4 capas" />
              <Prop k="Pasos" v="3 capas" />
              <Prop k="Logo" v="1 capa" />
              <small>Text styles</small>
              <Prop k="H1" v="Inter 56 / 800" />
              <Prop k="Body" v="Inter 17 / 400" />
            </>
          }
        >
          {bp === 0 ? (
            <Frame w={720} h={1500} scale={0.62} label="Desktop · 1200">
              <Orb color={color} t={t} width={720} />
            </Frame>
          ) : (
            <>
              <Frame w={390} h={844} scale={0.55} label="Phone · 390 × 844">
                <Orb color={color} t={t} width={390} mobile />
              </Frame>
              <div style={{ position: "absolute", left: "50%", marginLeft: -140, width: 280, top: 20 + 844 * 0.55 - 2, borderTop: "2px dashed #ffb547", ...rise(inn(t, 15600, 400)) }}>
                <span className="lp-chip is-warn" style={{ position: "absolute", right: -150, top: -14 }}>
                  pliegue · 844 px
                </span>
              </div>
            </>
          )}
        </FramerShell>
      </AppWindow>
      <Spot t={t} at={17200} until={21800} x={522} y={268} w={104} h={22} r={14} />
      <Toast t={t} at={7400} until={10000} x={420} y={600}>
        Un cambio en el estilo «Marca» → todos los botones a la vez
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [700, 560]],
          [1500, [1100, 144]],
          [6600, [1100, 144]],
          [7100, [1180, 144]],
          [9800, [1180, 144]],
          [10100, [1100, 144]],
          [11600, [700, 52]],
          [14000, [640, 400]],
        ]}
        clicks={[1600, 7150, 10150, 12000]}
      />
    </Stage>
  );
}

// ── 13 · El formulario y /gracias ─────────────────────────
function FramerFormulario({ t }: SceneProps) {
  const onThanks = t > 17600;
  const redirect = typed("/gracias", t, 13600, 10);
  return (
    <Stage tone="dark">
      <AppWindow x={50} y={30} w={1180} h={600} url="framer.com/projects/orbita" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell
          title={onThanks ? "Órbita — gracias" : "Órbita — Home"}
          left={<FramerLayers upto={onThanks ? 0 : 7} pages={t > 13000 ? ["Home", "gracias", "reserva-confirmada"] : ["Home"]} on={onThanks ? "gracias" : "Home"} />}
          right={
            onThanks ? (
              <>
                <small>Page settings · /gracias</small>
                <Prop k="Path" v="/gracias" />
                <Prop k="Title" v="Recibido · Órbita" />
                <small>SEO</small>
                <Prop k="Ocultar de buscadores" hl={t > 19000}>
                  <span className={`lp-fr__tog${t > 19600 ? " is-on" : ""}`} />
                </Prop>
                <Prop k="Meta robots" v={t > 19600 ? "noindex" : "index"} />
              </>
            ) : (
              <>
                <small>Form · Fields</small>
                <Prop k="Nombre" v="Text · Required" />
                <Prop k="Email" v="Email · Required" />
                <Prop k="País" v="Text" />
                <Prop k="Privacidad" v="Checkbox · sin marcar" hl={t > 2500 && t < 6400} />
                <small>Send To</small>
                <Prop k="Email" v={t > 7200 ? "hola@orbita.example" : "＋ Add…"} hl={t > 6600 && t < 10000} />
                <Prop k="Webhook" v={t > 10000 ? "https://hook…/crm" : "＋ Add…"} hl={t > 9800 && t < 12800} />
                <small>On submit</small>
                <Prop k="Redirect" hl={t > 13000}>
                  <b>
                    {redirect || "—"}
                    {t > 13600 && t < 15000 && <Caret t={t} color="#0a84ff" />}
                  </b>
                </Prop>
              </>
            )
          }
        >
          {onThanks ? (
            <Frame w={720} h={760} scale={0.66} label="/gracias · Desktop">
              <Thanks t={t} at={0} />
            </Frame>
          ) : (
            <Frame w={720} h={1500} scale={0.62} label="Desktop · 1200">
              <Orb t={t} width={720} scroll={600} />
            </Frame>
          )}
        </FramerShell>
      </AppWindow>
      <Toast t={t} at={20200} until={25000} x={420} y={600} tone="ok">
        ✓ /gracias fuera de Google: solo cuenta quien envía el formulario
      </Toast>
      <Cursor
        t={t}
        path={[
          [600, [700, 500]],
          [2400, [1110, 224]],
          [6600, [1110, 280]],
          [9800, [1110, 310]],
          [13000, [1110, 362]],
          [16800, [1110, 362]],
          [17400, [130, 156]],
          [19000, [1110, 180]],
          [22000, [800, 420]],
        ]}
        clicks={[2600, 6800, 10000, 13200, 17500, 19500]}
      />
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  WORKSHOP · Cal.com
// ══════════════════════════════════════════════════════════
function CalReservas({ t }: SceneProps) {
  const tab = t < 5000 ? 0 : t < 10500 ? 2 : t < 16500 ? 4 : 0;
  const tabs = ["Configuración", "Disponibilidad", "Límites", "Avanzado", "Confirmación", "Flujos"];
  const embed = t > 16500;
  return (
    <Stage tone="soft">
      <AppWindow x={50} y={30} w={1180} h={600} url={embed ? "framer.com/projects/orbita · /gracias" : "app.cal.com/event-types/diagnostico-20-min"} dark={embed} style={rise(inn(t, 0, 600), 30)}>
        {!embed ? (
          <div className="lp-cc">
            <aside className="lp-cc__side">
              <b style={{ padding: "4px 10px 12px", fontSize: 15 }}>Cal.com</b>
              <span className="is-on">Event Types</span>
              <span>Bookings</span>
              <span>Availability</span>
              <span>Routing</span>
              <span>Workflows</span>
              <span>Apps</span>
              <span>Settings</span>
            </aside>
            <div className="lp-cc__main">
              <div className="lp-cc__title">
                <span style={{ color: "#6b7280" }}>←</span>
                <b>Diagnóstico 20 min</b>
                <span className="lp-chip" style={{ background: "#f3f4f6", color: "#374151" }}>
                  cal.com/orbita/diagnostico-20-min
                </span>
                <span className="lp-cc__save">Save</span>
              </div>
              <div className="lp-cc__tabs">
                {tabs.map((x, i) => (
                  <span key={x} className={tab === i ? "is-on" : undefined}>
                    {x}
                  </span>
                ))}
              </div>
              {tab === 0 && (
                <div className="lp-cc__panel" style={rise(inn(t, 400, 400), 8)}>
                  <div className="lp-cc__field">
                    Title<span>Diagnóstico 20 min</span>
                  </div>
                  <div className="lp-cc__field">
                    Description<span>Te decimos dónde tributar y qué presentar. Ejemplo ficticio.</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div className="lp-cc__field is-hl">
                      Duration<span>{typed("20", t, 2200, 6) || "15"} minutes</span>
                    </div>
                    <div className="lp-cc__field">
                      Location<span>Google Meet</span>
                    </div>
                  </div>
                </div>
              )}
              {tab === 2 && (
                <div className="lp-cc__panel" style={rise(inn(t, 5000, 400), 8)}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div className={`lp-cc__field${t > 5600 && t < 7800 ? " is-hl" : ""}`}>
                      Before event<span>No buffer time</span>
                    </div>
                    <div className={`lp-cc__field${t > 5600 && t < 7800 ? " is-hl" : ""}`}>
                      After event<span>{t > 6200 ? "10 minutes" : "No buffer time"}</span>
                    </div>
                  </div>
                  <div className={`lp-cc__field${t > 7800 ? " is-hl" : ""}`}>
                    Minimum notice<span>{t > 8400 ? "4 hours" : "2 hours"}</span>
                  </div>
                  <div className="lp-cc__row">
                    <div>
                      <b>Limit booking frequency</b>
                      <small>Máximo 6 diagnósticos al día</small>
                    </div>
                    <span className={`lp-tog${t > 9400 ? " is-on" : ""}`} />
                  </div>
                </div>
              )}
              {tab === 4 && (
                <div className="lp-cc__panel" style={rise(inn(t, 10500, 400), 8)}>
                  <div className="lp-cc__row">
                    <div>
                      <b>Redirect on booking</b>
                      <small>Redirige a una URL propia al reservar</small>
                    </div>
                    <span className={`lp-tog${t > 11600 ? " is-on" : ""}`} />
                  </div>
                  {t > 11600 && (
                    <div className="lp-cc__field is-hl" style={rise(inn(t, 11600, 300), 6)}>
                      Redirect URL
                      <span className="lp-mono" style={{ fontSize: 12.5 }}>
                        {typed(`https://${SITE}/reserva-confirmada`, t, 12000, 30)}
                      </span>
                    </div>
                  )}
                  <div className="lp-cc__row" style={{ opacity: t > 13800 ? 1 : 0.4 }}>
                    <div>
                      <b>Forward parameters</b>
                      <small>Añade a la URL datos de la reserva (hora, email…). No los envíes a GA4 ni a Meta.</small>
                    </div>
                    <span className="lp-tog is-on" />
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <FramerShell
            title="Órbita — gracias"
            left={<FramerLayers upto={0} pages={["Home", "gracias", "reserva-confirmada"]} on="gracias" />}
            right={
              <>
                <small>Embed</small>
                <Prop k="Type" v="URL" />
                <Prop k="URL" v={typed("https://cal.com/orbita/diagnostico-20-min", t, 17400, 40) || "—"} hl />
                <Prop k="Height" v="620" />
              </>
            }
          >
            <Frame w={720} h={760} scale={0.66} label="/gracias · Desktop">
              <Thanks t={t} at={18600} pick={19400} />
            </Frame>
          </FramerShell>
        )}
      </AppWindow>
      <Toast t={t} at={15600} until={17200} x={520} y={600}>
        ⧉ Enlace copiado
      </Toast>
      <Cursor
        t={t}
        path={[
          [400, [800, 600]],
          [2000, [460, 352]],
          [4700, [560, 152]],
          [6000, [880, 230]],
          [8200, [600, 300]],
          [9300, [1150, 372]],
          [10300, [780, 152]],
          [11400, [1150, 232]],
          [15200, [740, 106]],
          [17000, [1110, 140]],
          [20000, [700, 400]],
        ]}
        clicks={[2100, 4900, 6100, 8300, 9400, 10500, 11500, 15400, 17200]}
      />
      <Turn t={t} at={22000} min={12} />
    </Stage>
  );
}

// ── 15 · Publicar y probar en el móvil ────────────────────
function Publicar({ t }: SceneProps) {
  const pub = prog(t, 1000, 3600);
  const domains = t > 5000 && t < 11500;
  const phone = t > 11500;
  const name = phone ? typed("Laura", t, 12600, 12) : undefined;
  const email = phone && t > 13400 ? typed("laura@ejemplo.com", t, 13400, 18) : undefined;
  const country = phone && t > 14600 ? typed("Portugal", t, 14600, 14) : undefined;
  const sent = t > 16400 ? "ok" : t > 15800 ? "sending" : "no";
  return (
    <Stage tone="dark">
      <AppWindow x={50} y={30} w={phone ? 760 : 1180} h={600} url="framer.com/projects/orbita" dark style={rise(inn(t, 0, 600), 30)}>
        <FramerShell publish={t > 800 && t < 1100} right={<><small>Site</small><Prop k="Plan" v={t > 5000 ? "Basic" : "Free"} /><Prop k="Domain" v={t > 9000 ? "orbita-asesoria.es" : SITE} /></>}>
          <Frame w={720} h={1500} scale={phone ? 0.42 : 0.62}>
            <Orb t={t} width={720} />
          </Frame>
        </FramerShell>
        {!domains && !phone && (
          <div className="lp-fr__modal" style={{ right: 30, top: 60, width: 380, ...pop(inn(t, 900, 300)) }}>
            <b>{pub < 1 ? "Publishing…" : "Your site is live"}</b>
            <div style={{ height: 6, borderRadius: 6, background: "#2a2a2d", overflow: "hidden" }}>
              <i style={{ display: "block", height: "100%", width: `${pub * 100}%`, background: pub < 1 ? "#0a84ff" : "#0f9d8a" }} />
            </div>
            <div className="lp-fr__area lp-mono" style={{ fontSize: 13 }}>
              https://{SITE}
            </div>
          </div>
        )}
        {domains && (
          <div className="lp-fr__modal" style={{ left: 200, top: 60, width: 720, ...pop(inn(t, 5000, 350)) }}>
            <b>Site Settings › Domains</b>
            <div className="lp-fr__prop">
              <span>Custom domain</span>
              <b className="lp-mono">{typed("orbita-asesoria.es", t, 5600, 16)}</b>
            </div>
            <small style={{ color: "#a8a8ae" }}>En tu registrador de dominios (DNS), crea los registros que Framer te muestra aquí:</small>
            <div className="lp-tbl" style={{ background: "#111", borderRadius: 10, color: "#d0d0d5" }}>
              <div className="is-th" style={{ gridTemplateColumns: "90px 120px 1fr 90px", background: "#1e1e21", color: "#8e8e94" }}>
                <span>Tipo</span>
                <span>Nombre</span>
                <span>Valor</span>
                <span>Estado</span>
              </div>
              {[
                ["A", "@", "el valor que te da Framer"],
                ["CNAME", "www", "el valor que te da Framer"],
              ].map(([ty, n, v], i) => (
                <div key={ty} style={{ gridTemplateColumns: "90px 120px 1fr 90px", borderColor: "#2a2a2d", ...rise(inn(t, 7000 + i * 500, 300), 6) }}>
                  <b>{ty}</b>
                  <span className="lp-mono">{n}</span>
                  <span className="lp-mono" style={{ color: "#8e8e94" }}>
                    ⧉ {v}
                  </span>
                  <span className={`lp-chip ${t > 9400 ? "is-ok" : "is-warn"}`}>{t > 9400 ? "✓ OK" : "Pendiente"}</span>
                </div>
              ))}
            </div>
            <small style={{ color: "#a8a8ae" }}>La propagación tarda de minutos a 48 h. El HTTPS lo pone Framer.</small>
          </div>
        )}
      </AppWindow>
      {phone && (
        <div className="lp-phone" style={{ left: 880, top: 96, ...rise(inn(t, 11500, 600), 40) }}>
          <div>
            <Orb t={t} width={228} mobile scroll={t > 12200 ? 1500 : 0} name={name} email={email} country={country} checked={t > 15400} sent={sent} />
          </div>
        </div>
      )}
      <Toast t={t} at={16800} until={21800} x={330} y={600} tone="ok">
        ✓ Nuevo envío del formulario · Laura · laura@ejemplo.com
      </Toast>
      <Turn t={t} at={17500} min={4} />
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  OPTIMIZACIÓN · Google Tag Manager
// ══════════════════════════════════════════════════════════
const GTM_HEAD = [
  "<!-- Google Tag Manager -->",
  "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':",
  "new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],",
  "j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=",
  "'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);",
  `})(window,document,'script','dataLayer','${GTM_ID}');</script>`,
];
const GTM_BODY = [
  "<!-- Google Tag Manager (noscript) -->",
  `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}"`,
  'height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>',
];

function GtmShell({ children, nav = "Etiquetas", right }: { children: ReactNode; nav?: string; right?: ReactNode }) {
  return (
    <div className="lp-gtm">
      <div className="lp-gtm__top">
        <Mark tool="gtm" size={24} />
        <b>Tag Manager</b>
        <span style={{ color: "#5f6368" }}>Órbita › orbita.framer.website</span>
        <span className="lp-mono">{GTM_ID}</span>
        <span style={{ marginLeft: "auto" }} />
        {right ?? (
          <>
            <span className="lp-gtm__btn is-ghost">Vista previa</span>
            <span className="lp-gtm__btn">Enviar</span>
          </>
        )}
      </div>
      <div className="lp-gtm__body">
        <div className="lp-gtm__nav">
          {["Resumen", "Etiquetas", "Activadores", "Variables", "Carpetas", "Plantillas"].map((n) => (
            <span key={n} className={n === nav ? "is-on" : undefined}>
              {n}
            </span>
          ))}
        </div>
        <div className="lp-gtm__main">{children}</div>
      </div>
    </div>
  );
}

// ── 16 · Instalar el contenedor ───────────────────────────
function GtmInstalar({ t }: SceneProps) {
  const stage = t < 6000 ? 0 : t < 9500 ? 1 : 2;
  return (
    <Stage tone="soft">
      <AppWindow x={50} y={30} w={1180} h={600} url={stage < 2 ? "tagmanager.google.com/#/admin/accounts/create" : "framer.com/projects/orbita · Site Settings"} dark={stage === 2} style={rise(inn(t, 0, 600), 30)}>
        {stage < 2 && (
          <GtmShell nav="Resumen" right={<span className="lp-gtm__btn">Crear</span>}>
            <div className="lp-gtm__card" style={{ maxWidth: 640 }}>
              <b>Añadir una cuenta nueva</b>
              <div className="lp-gtm__f">
                Nombre de la cuenta<span>{typed("Órbita", t, 900, 14)}</span>
              </div>
              <div className="lp-gtm__f">
                País<span>España</span>
              </div>
              <div className="lp-gtm__f">
                Nombre del contenedor<span>{typed(SITE, t, 2200, 26)}</span>
              </div>
              <div className="lp-gtm__f" style={{ paddingBottom: 6 }}>
                Plataforma de destino
              </div>
              <div className="lp-gtm__opt">
                {["Web", "iOS", "Android", "AMP", "Servidor"].map((p) => (
                  <span key={p} className={p === "Web" && t > 4200 ? "is-on" : undefined}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
            {stage === 1 && (
              <div className="lp-gtm__card" style={{ position: "absolute", left: 40, right: 40, top: 20, ...pop(inn(t, 6000, 350)), zIndex: 5 }}>
                <b>Instalar Google Tag Manager</b>
                <div className="lp-gtm__f">
                  Pega este código lo más arriba posible en el &lt;head&gt; de la página:
                  <div style={{ background: "#202124", borderRadius: 6, padding: 10 }}>
                    <CodeLines lines={GTM_HEAD} t={t} at={6200} every={70} hl={[5]} />
                  </div>
                </div>
                <div className="lp-gtm__f">
                  Pega este código inmediatamente después de la etiqueta de apertura &lt;body&gt;:
                  <div style={{ background: "#202124", borderRadius: 6, padding: 10 }}>
                    <CodeLines lines={GTM_BODY} t={t} at={6800} every={70} />
                  </div>
                </div>
              </div>
            )}
          </GtmShell>
        )}
        {stage === 2 && (
          <FramerShell
            right={
              <>
                <small>Site Settings</small>
                <Prop k="General" v="›" />
                <Prop k="Domains" v="›" />
                <Prop k="Code" v="›" hl />
                <Prop k="SEO" v="›" />
              </>
            }
          >
            <div style={{ position: "absolute", inset: 16, display: "grid", gridTemplateRows: "auto 1fr 1fr", gap: 10 }}>
              <b style={{ fontSize: 15, color: "#fff" }}>Custom Code</b>
              <div className="lp-fr__code" style={{ boxShadow: t > 9500 && t < 15500 ? "0 0 0 2px #0a84ff" : undefined }}>
                <small style={{ color: "#8e8e94" }}>Placement: Start of &lt;head&gt; · Pages: All · Run: Once</small>
                <CodeLines lines={GTM_HEAD} t={t} at={11000} every={80} />
              </div>
              <div className="lp-fr__code" style={{ boxShadow: t > 15500 ? "0 0 0 2px #0a84ff" : undefined }}>
                <small style={{ color: "#8e8e94" }}>Placement: Start of &lt;body&gt; · Pages: All · Run: Once</small>
                <CodeLines lines={GTM_BODY} t={t} at={16600} every={80} />
              </div>
            </div>
          </FramerShell>
        )}
      </AppWindow>
      <Keys t={t} at={10800} label="⌘ V" x={640} y={590} />
      <Keys t={t} at={16400} label="⌘ V" x={640} y={590} />
      <div className="lp-card" style={{ left: 820, top: 470, width: 380, padding: "14px 16px", ...rise(inn(t, 21000, 500)), zIndex: 30 }}>
        <span className="lp-chip is-warn">Plan</span>
        <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.4 }}>
          ¿Campo <b>Custom Code</b> bloqueado? Sube a <b>Basic (10 $/mes)</b>. GA4 sola también va en su campo de Site Settings.
        </p>
      </div>
      <Cursor
        t={t}
        path={[
          [400, [700, 600]],
          [800, [400, 200]],
          [4000, [300, 420]],
          [5400, [1170, 56]],
          [8400, [900, 480]],
          [9800, [1110, 222]],
          [10600, [600, 200]],
          [15800, [600, 420]],
          [20000, [800, 520]],
        ]}
        clicks={[4200, 5600, 8600, 10000, 10700, 16200]}
      />
    </Stage>
  );
}

// ── 17 · Las etiquetas ────────────────────────────────────
function GtmEtiquetas({ t }: SceneProps) {
  const sheet = t > 12000 && t < 23600;
  const shown = (i: number) => (i < 2 ? 5500 + i * 1200 : i < 4 ? 8000 + (i - 2) * 800 : 24000 + (i - 4) * 900);
  return (
    <Stage tone="soft">
      <AppWindow x={50} y={30} w={1180} h={600} url="tagmanager.google.com/#/container/…/workspaces/2/tags" style={rise(inn(t, 0, 600), 30)}>
        <GtmShell>
          <div className="lp-gtm__card">
            <b>Etiquetas</b>
            <div className="lp-tbl">
              <div className="is-th" style={{ gridTemplateColumns: "1.3fr 1fr 1.4fr 1fr", borderRadius: 0 }}>
                <span>Nombre</span>
                <span>Tipo</span>
                <span>Activadores</span>
                <span>Consentimiento</span>
              </div>
              {GTM_TAGS.map((g, i) =>
                t < shown(i) ? null : (
                  <div key={g.name} className={(i >= 2 && i < 4 && t > 12000 && t < 23600) || (i >= 4 && t > 24000) ? "is-hl" : undefined} style={{ gridTemplateColumns: "1.3fr 1fr 1.4fr 1fr", ...rise(inn(t, shown(i), 300), 6) }}>
                    <b style={{ color: "#1967d2", fontWeight: 500 }}>{g.name}</b>
                    <span>{g.type}</span>
                    <span className="lp-mono" style={{ fontSize: 11.5 }}>
                      {g.trigger}
                    </span>
                    <span className="lp-chip">{g.consent}</span>
                  </div>
                ),
              )}
            </div>
          </div>
          {sheet && (
            <div className="lp-gtm__sheet" style={{ transform: `translateX(${(1 - inn(t, 12000, 450)) * 640}px)` }}>
              <b style={{ fontSize: 17, fontWeight: 500 }}>GA4 · generate_lead</b>
              <div className="lp-gtm__sec">
                <small>Configuración de la etiqueta</small>
                <div className="lp-gtm__kv">
                  <span>Tipo</span>
                  <b>Google Analytics: evento de GA4</b>
                </div>
                <div className="lp-gtm__kv">
                  <span>ID de medición</span>
                  <b className="lp-mono">{GA_ID}</b>
                </div>
                <div className="lp-gtm__kv">
                  <span>Nombre del evento</span>
                  <b className="lp-mono">{typed("generate_lead", t, 13000, 20)}</b>
                </div>
                <div className="lp-gtm__kv">
                  <span>Parámetros</span>
                  <b className="lp-mono" style={{ fontSize: 12 }}>
                    form_name = diagnostico · currency = EUR
                  </b>
                </div>
                <div className="lp-gtm__kv">
                  <span>Consentimiento</span>
                  <b>Requiere analytics_storage</b>
                </div>
              </div>
              <div className="lp-gtm__sec" style={{ boxShadow: t > 15000 ? "0 0 0 2px #1a73e8" : undefined }}>
                <small>Activación · Lead · /gracias</small>
                <div className="lp-gtm__kv">
                  <span>Tipo de activador</span>
                  <b>Vista de página</b>
                </div>
                <div className="lp-gtm__kv">
                  <span>Se activa en</span>
                  <b>Algunas vistas de página</b>
                </div>
                <div className="lp-gtm__cond" style={{ ...rise(inn(t, 15600, 300), 6), boxShadow: t > 18500 ? "0 0 0 3px #ffb547" : undefined, borderRadius: 4 }}>
                  <span>Page Path</span>
                  <span>contiene</span>
                  <span className="lp-mono">/gracias</span>
                </div>
              </div>
            </div>
          )}
        </GtmShell>
      </AppWindow>
      <div className="lp-card" style={{ left: 880, top: 470, width: 330, padding: "12px 14px", opacity: window_(t, 500, 5600), zIndex: 30, display: "flex", gap: 10, alignItems: "center" }}>
        <span className="lp-file__ico" style={{ background: "#188038", width: 40, height: 50, fontSize: 10 }}>
          XLSX
        </span>
        <span style={{ fontSize: 13 }}>
          <b>plan-medicion-y-embudo.xlsx</b>
          <br />
          Pestaña «Plan de eventos»: una fila = una etiqueta
        </span>
      </div>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 18800, 500)), left: 40, bottom: 110, opacity: t > 23600 ? 0 : undefined }}>
        <b>Por qué en /gracias</b>
        Sólo llega quien ha enviado el formulario de verdad.
      </div>
    </Stage>
  );
}

// ── 18 · Consentimiento ───────────────────────────────────
function Cookies({ t }: SceneProps) {
  const granted = t > 14000;
  const states = ["ad_storage", "analytics_storage", "ad_user_data", "ad_personalization"];
  return (
    <Stage tone="dark">
      <AppWindow x={50} y={30} w={780} h={600} url={SITE} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <Orb t={t} width={780} />
          {t > 4000 && t < 14400 && (
            <div className="lp-card" style={{ left: 120, right: 120, bottom: 20, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", ...rise(inn(t, 4200, 400), 20) }}>
              <p style={{ margin: 0, fontSize: 13, flex: 1 }}>Usamos cookies de analítica y publicidad solo si las aceptas.</p>
              <span className="lp-orb__btn" style={{ background: "#fff", color: "#161326", border: "1px solid #d8d5e6" }}>
                Rechazar
              </span>
              <span className="lp-orb__btn" style={{ background: BRAND, transform: t > 13700 && t < 14000 ? "scale(.92)" : undefined }}>
                Aceptar
              </span>
            </div>
          )}
        </div>
      </AppWindow>
      <div className="lp-card" style={{ left: 860, top: 96, width: 380, padding: "16px 18px", display: "grid", gap: 8, ...rise(inn(t, 4000, 500), 20) }}>
        <small style={{ fontSize: 12, fontWeight: 800, color: BRAND, letterSpacing: ".08em", textTransform: "uppercase" }}>Framer · Cookie Banner</small>
        <div className="lp-cons">
          <div>
            <span>Contenedor GTM</span>
            <b className="lp-mono">{GTM_ID}</b>
          </div>
          <div>
            <span>Visitantes de la UE</span>
            <b>Opt-in</b>
          </div>
          <div>
            <span>Botones</span>
            <b>Aceptar · Rechazar</b>
          </div>
        </div>
      </div>
      <div className="lp-card" style={{ left: 860, top: 290, width: 380, padding: "16px 18px", display: "grid", gap: 8, ...rise(inn(t, 10000, 500), 20) }}>
        <small style={{ fontSize: 12, fontWeight: 800, color: BRAND, letterSpacing: ".08em", textTransform: "uppercase" }}>Consent Mode v2 · estado</small>
        <div className="lp-cons">
          {states.map((s, i) => (
            <div key={s}>
              <span className="lp-mono">{s}</span>
              <span className={`lp-chip ${granted && t > 14000 + i * 200 ? "is-ok" : "is-bad"}`}>{granted && t > 14000 + i * 200 ? "granted" : "denied"}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="axr-vs__rule" style={{ ...rise(inn(t, 15200, 500)), left: 860, bottom: 96, maxWidth: 380 }}>
        <b>Espacio Económico Europeo</b>
        Google exige Consent Mode v2 para usar estos datos en sus anuncios.
      </div>
      <Cursor
        t={t}
        path={[
          [4600, [700, 600]],
          [12600, [640, 560]],
          [13800, [690, 574]],
          [16000, [800, 500]],
        ]}
        clicks={[13850]}
      />
      <Turn t={t} at={19500} min={10} />
    </Stage>
  );
}

// ── 19 · Rendimiento ──────────────────────────────────────
function Rendimiento({ t }: SceneProps) {
  const after = t > 12000;
  const score = Math.round(track(t, [
    [1000, 0],
    [3400, 71],
    [12000, 71],
    [13400, 94],
  ]));
  const C = 2 * Math.PI * 62;
  const col = score >= 90 ? "#0b8043" : "#e37400";
  return (
    <Stage tone="soft">
      <AppWindow x={50} y={30} w={1180} h={600} url={`pagespeed.web.dev/analysis?url=https://${SITE}`} style={rise(inn(t, 0, 600), 30)}>
        <div className="lp-ps">
          <div style={{ display: "grid", justifyItems: "center", gap: 10, alignContent: "start" }}>
            <div style={{ display: "flex", gap: 6 }}>
              <span className="lp-chip" style={{ background: "#e8f0fe", color: "#1967d2" }}>
                📱 Móvil
              </span>
              <span className="lp-chip" style={{ background: "#f1f3f4", color: "#5f6368" }}>
                Ordenador
              </span>
            </div>
            <svg width="170" height="170" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="62" fill={`${col}14`} stroke="#e8eaed" strokeWidth="10" />
              <circle cx="80" cy="80" r="62" fill="none" stroke={col} strokeWidth="10" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90 80 80)" strokeLinecap="round" />
              <text x="80" y="92" textAnchor="middle" fontSize="40" fontWeight="700" fill={col}>
                {score}
              </text>
            </svg>
            <b>Rendimiento</b>
            <div style={{ position: "relative", width: 300, ...rise(inn(t, 10500, 400), 10) }} className="lp-card">
              <div style={{ position: "relative", padding: "12px 14px", fontSize: 13, display: "grid", gap: 6 }}>
                <b>Imagen del hero</b>
                <span>
                  <span className="lp-mono">hero.png</span> 2,4 MB → <span className="lp-mono">hero.webp</span> {after ? "180 KB ✓" : "…"}
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
            <b style={{ fontSize: 15 }}>Métricas · datos de laboratorio</b>
            <div className="lp-ps__m">
              {[
                ["Largest Contentful Paint", after ? "1,9 s" : "4,1 s", after ? "g" : "r", 5000],
                ["Cumulative Layout Shift", "0,02", "g", 6000],
                ["Total Blocking Time", "90 ms", "g", 7000],
                ["First Contentful Paint", "1,1 s", "g", 8000],
              ].map(([k, v, c, at]) => (
                <div key={k as string} className={`is-${c}`} style={rise(inn(t, at as number, 300), 8)}>
                  <small>{k}</small>
                  <b>{v}</b>
                </div>
              ))}
            </div>
            <div className="lp-card" style={{ position: "relative", padding: "14px 16px", ...rise(inn(t, 15500, 500), 10) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <Mark tool="clarity" size={26} />
                <b>Microsoft Clarity · mapa de calor (gratis)</b>
              </div>
              <div style={{ position: "relative", height: 130, borderRadius: 10, overflow: "hidden", background: "#f6f5fb" }}>
                {[
                  [70, 40, 60, "#ff3b30"],
                  [200, 70, 40, "#ffb547"],
                  [330, 50, 50, "#ff6a4d"],
                  [480, 90, 34, "#ffd38a"],
                ].map(([x, y, r, c], i) => (
                  <i key={i} style={{ position: "absolute", left: x as number, top: y as number, width: (r as number) * 2, height: (r as number) * 2, marginLeft: -(r as number), marginTop: -(r as number), borderRadius: "50%", background: `radial-gradient(circle, ${c}, transparent 70%)`, opacity: inn(t, 16200 + i * 300, 500) }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </AppWindow>
    </Stage>
  );
}

// ── 20 · Errores típicos ──────────────────────────────────
const ERRORES = [
  { at: 3500, bad: "Medir el lead con el clic del botón", bs: "Cuenta clics aunque el formulario falle", good: "Mídelo en la vista de /gracias", gs: "Page Path contiene /gracias" },
  { at: 8000, bad: "/gracias indexada en Google", bs: "Visitas orgánicas que cuentan como leads", good: "Ocultar de buscadores", gs: "Ajustes de página → SEO → noindex" },
  { at: 13000, bad: "Píxel pegado a mano y también en GTM", bs: "Cada Lead se cuenta dos veces", good: "Todo en Tag Manager", gs: "En Framer sólo los 2 fragmentos del contenedor" },
  { at: 17500, bad: "Publicar Framer y no el contenedor", bs: "En Vista previa funciona; en la web real, no", good: "GTM → Enviar → Publicar", gs: "Nombra la versión: «v1 · lanzamiento»" },
  { at: 22000, bad: "Anuncios sin UTM", bs: "GA4 los mete en «Unassigned»", good: "URL de la pestaña UTM", gs: "utm_content={{ad.name}} en Meta" },
];

function Errores({ t }: SceneProps) {
  return (
    <Stage tone="dark">
      <Head t={t} k="Errores típicos" title="Cinco errores que vemos siempre, y su arreglo" />
      {ERRORES.map((e, i) => {
        const p = inn(t, e.at, 500);
        const fixed = prog(t, e.at + 1800, e.at + 2400);
        return (
          <div key={e.bad} className="lp-err" style={{ top: 122 + i * 92, ...rise(p, 16), opacity: p }}>
            <i>0{i + 1}</i>
            <div>
              <b style={{ color: "#b3261e" }}>✕ {e.bad}</b>
              <small>{e.bs}</small>
            </div>
            <u>→</u>
            <div style={{ opacity: 0.2 + fixed * 0.8 }}>
              <b style={{ color: "#0b6b5c" }}>✓ {e.good}</b>
              <small className="lp-mono">{e.gs}</small>
            </div>
          </div>
        );
      })}
    </Stage>
  );
}

// ══════════════════════════════════════════════════════════
//  RESULTADO
// ══════════════════════════════════════════════════════════

// ── 21 · La prueba con Tag Assistant ──────────────────────
function Prueba({ t }: SceneProps) {
  const thanks = t > 9400;
  const events = [
    { at: 1200, n: "Consent Default", i: "C" },
    { at: 2000, n: "Container Loaded", i: "1" },
    { at: 5400, n: "Consent Update", i: "C" },
    { at: 9600, n: "Page View · /gracias", i: "2" },
  ];
  const fired = [
    { at: 2400, n: "GA4 · Etiqueta de Google", c: 1 },
    { at: 5800, n: "Meta · PageView", c: 1 },
    { at: 10200, n: "GA4 · generate_lead", c: 1 },
    { at: 10600, n: "Meta · Lead", c: 1 },
  ];
  const publish = t > 22500;
  return (
    <Stage tone="soft">
      <AppWindow x={40} y={30} w={540} h={590} url={thanks ? `${SITE}/gracias?gtm_debug=…` : `${SITE}/?gtm_debug=…`} style={rise(inn(t, 0, 600), 30)}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {thanks ? (
            <div style={{ transform: "scale(.75)", transformOrigin: "0 0", width: 720 }}>
              <Thanks t={t} at={9600} />
            </div>
          ) : (
            <Orb t={t} width={540} mobile scroll={t > 6000 ? 1020 : 0} name={t > 6400 ? typed("Laura", t, 6600, 12) : undefined} email={t > 7200 ? typed("laura@ejemplo.com", t, 7300, 22) : undefined} country={t > 8200 ? "Portugal" : undefined} checked={t > 8500} sent={t > 9000 ? "sending" : "no"} />
          )}
          {t > 4200 && t < 5600 && (
            <div className="lp-card" style={{ left: 30, right: 30, bottom: 20, padding: "10px 12px", display: "flex", gap: 8, alignItems: "center", fontSize: 12 }}>
              <span style={{ flex: 1 }}>¿Aceptas cookies de analítica y publicidad?</span>
              <span className="lp-orb__btn" style={{ background: BRAND, transform: t > 5200 ? "scale(.92)" : undefined }}>
                Aceptar
              </span>
            </div>
          )}
          <span className="lp-chip is-ok" style={{ position: "absolute", right: 10, top: 10 }}>
            Tag Assistant conectado
          </span>
        </div>
      </AppWindow>
      <AppWindow x={600} y={30} w={640} h={590} url="tagassistant.google.com" style={rise(inn(t, 300, 600), 30)}>
        <div className="lp-ta">
          <div className="lp-ta__left">
            <small style={{ padding: "4px 14px 8px", color: "#5f6368", fontSize: 11, fontWeight: 700 }}>RESUMEN</small>
            {events.map((e) =>
              t < e.at ? null : (
                <span key={e.n} className={e.n.includes("gracias") ? "is-on" : undefined} style={rise(inn(t, e.at, 300), 6)}>
                  <i>{e.i}</i>
                  {e.n}
                </span>
              ),
            )}
          </div>
          <div className="lp-ta__main">
            <small>Etiquetas activadas</small>
            {fired.map((f) =>
              t < f.at ? null : (
                <div key={f.n} className={`lp-ta__tag${f.n.includes("lead") || f.n.includes("Lead") ? " is-hl" : ""}`} style={rise(inn(t, f.at, 300), 6)}>
                  <b style={{ fontWeight: 600 }}>{f.n}</b>
                  <span className="lp-chip is-ok">Activada {f.c} vez</span>
                </div>
              ),
            )}
            <small>Etiquetas no activadas</small>
            {["GA4 · book_appointment", "Meta · Schedule"].map((n) => (
              <div key={n} className="lp-ta__tag is-off">
                <span>{n}</span>
                <span>esperando /reserva-confirmada</span>
              </div>
            ))}
          </div>
        </div>
      </AppWindow>
      <div className="lp-card" style={{ left: 640, top: 380, width: 280, padding: "12px 14px", ...pop(inn(t, 16500, 450)), zIndex: 30 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
          <Mark tool="ga" size={20} />
          <b style={{ fontSize: 14 }}>GA4 · DebugView</b>
        </div>
        <span className="lp-chip" style={{ background: "#e6f4ea", color: "#137333" }}>
          ● generate_lead · form_name=diagnostico
        </span>
      </div>
      <div className="lp-card" style={{ left: 940, top: 380, width: 280, padding: "12px 14px", ...pop(inn(t, 18200, 450)), zIndex: 30 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
          <Mark tool="meta" size={20} />
          <b style={{ fontSize: 14 }}>Meta · Probar eventos</b>
        </div>
        <span className="lp-chip is-ok">Lead · Recibido · hace 3 s</span>
      </div>
      <div className="lp-card" style={{ left: 760, top: 520, width: 420, padding: "12px 14px", ...pop(inn(t, 22500, 450)), zIndex: 31, display: "flex", gap: 10, alignItems: "center" }}>
        <Mark tool="gtm" size={26} />
        <span style={{ flex: 1, fontSize: 13 }}>
          <b>Enviar → Publicar</b>
          <br />
          Versión «v1 · lanzamiento landing»
        </span>
        <span className={`lp-chip ${publish && t > 23600 ? "is-ok" : ""}`}>{t > 23600 ? "✓ Publicada" : "Publicando…"}</span>
      </div>
      <Cursor
        t={t}
        path={[
          [3800, [300, 560]],
          [5000, [500, 566]],
          [6200, [300, 300]],
          [8400, [70, 440]],
          [8900, [290, 520]],
          [10400, [400, 400]],
        ]}
        clicks={[5200, 8500, 8950]}
        hidden={t > 11000}
      />
      <Turn t={t} at={24500} min={4} />
    </Stage>
  );
}

// ── 22 · El embudo en la hoja ─────────────────────────────
function Embudo({ t }: SceneProps) {
  const inputs = [
    ["Presupuesto de anuncios al mes", "600 €", 4600],
    ["Coste por clic (CPC) medio", "0,45 €", 5600],
    ["Visitas orgánicas y directas al mes", "300", 6400],
    ["Conversión visita → lead", "6,0 %", 7200],
    ["Lead → reserva en el calendario", "45,0 %", 8000],
    ["Reserva → asiste a la llamada", "80,0 %", 8600],
    ["Llamada → cliente", "25,0 %", 9200],
    ["Precio mensual del servicio", "79 €", 9800],
    ["Meses que se queda un cliente", "10", 10300],
    ["Margen bruto", "65,0 %", 10800],
  ] as const;
  const bars = [
    ["Visitas", 1633],
    ["Leads", 98],
    ["Reservas", 44],
    ["Llamadas", 35],
    ["Clientes", 8.8],
  ] as const;
  const kpis = [
    ["Coste por lead", "6,12 €", 11000],
    ["CAC", "68,03 €", 12400],
    ["LTV / CAC", "7,5", 13600],
    ["CPL máximo rentable", "15,40 €", 14800],
  ] as const;
  const g = inn(t, 11000, 1600);
  return (
    <Stage tone="soft">
      <AppWindow x={40} y={30} w={640} h={590} url="plan-medicion-y-embudo.xlsx · Supuestos" style={rise(inn(t, 0, 600), 30)}>
        <div className="lp-xl">
          <div className="lp-xl__bar">
            <b className="lp-mono" style={{ fontSize: 11 }}>
              B5
            </b>
            <span className="lp-xl__fx lp-mono">{t > 4600 ? "600" : ""}</span>
          </div>
          <div className="lp-xl__grid">
            <span className="is-h" />
            <span className="is-h">A</span>
            <span className="is-h">B</span>
            <span className="is-h">C</span>
            {["Supuesto", "Valor", "Unidad"].map((h, i) => (
              <span key={h} style={{ gridColumn: i === 0 ? "2" : undefined, background: "#5b3df0", color: "#fff", fontWeight: 700 }}>
                {h}
              </span>
            )).reduce<ReactNode[]>((a, el, i) => (i === 0 ? [<span key="n4" className="is-h">4</span>, el] : [...a, el]), [])}
            {inputs.map(([k, v, at], i) => [
              <span key={`n${i}`} className="is-h">
                {5 + i}
              </span>,
              <span key={`k${i}`}>{k}</span>,
              <span key={`v${i}`} className={`is-in${t > at && t < at + 900 ? " is-sel" : ""}`}>
                {t > at ? v : ""}
              </span>,
              <span key={`u${i}`} style={{ color: "#5f6368" }}>
                {v.includes("€") ? "€" : v.includes("%") ? "%" : ""}
              </span>,
            ])}
          </div>
          <div className="lp-xl__tabs">
            {["Instrucciones", "Supuestos", "Embudo", "Escenarios", "Plan de eventos", "UTM", "QA", "Dashboard"].map((x) => (
              <span key={x} className={x === "Supuestos" ? "is-on" : undefined}>
                {x}
              </span>
            ))}
          </div>
        </div>
      </AppWindow>
      <div className="lp-card" style={{ left: 710, top: 84, width: 530, height: 296, padding: "16px 20px", ...rise(inn(t, 2000, 500), 20) }}>
        <small style={{ fontSize: 12, fontWeight: 800, color: BRAND, letterSpacing: ".08em", textTransform: "uppercase" }}>Embudo del mes · fórmulas</small>
        <div style={{ display: "grid", gap: 10, marginTop: 12 }}>
          {bars.map(([k, v]) => (
            <div key={k} style={{ display: "grid", gridTemplateColumns: "80px 1fr 60px", gap: 10, alignItems: "center", fontSize: 13 }}>
              <span>{k}</span>
              <i style={{ display: "block", height: 22, borderRadius: 6, background: k === "Leads" ? "#ffb547" : BRAND, width: `${Math.max(2, (Math.log10(v + 1) / Math.log10(1634)) * 100 * g)}%` }} />
              <b style={{ textAlign: "right" }}>{g > 0.95 ? v.toLocaleString("es-ES") : "…"}</b>
            </div>
          ))}
        </div>
        <small style={{ display: "block", marginTop: 10, color: "#6c6880", fontSize: 11 }}>Escala logarítmica para que se vean todos los pasos.</small>
      </div>
      <div style={{ position: "absolute", left: 710, top: 396, width: 530, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {kpis.map(([k, v, at]) => (
          <div key={k} className="lp-kpi" style={pop(inn(t, at, 450))}>
            <small>{k}</small>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <ExampleTag t={t} x={710} y={580} at={17000} label="Cifras de ejemplo · cambia las celdas amarillas" />
      <Turn t={t} at={20000} min={3} />
    </Stage>
  );
}

// ── 23 · Cierre ───────────────────────────────────────────
function Cierre({ t }: SceneProps) {
  const items = [
    { k: "Landing", v: "Publicada en Framer, 7 bloques" },
    { k: "Reservas", v: "Cal.com en /gracias" },
    { k: "Medición", v: "GTM · GA4 · Meta · consentimiento" },
    { k: "Kit", v: "Framework, prompts, web, hoja, checklist" },
  ];
  const tag = ["Learn something.", "Build something.", "Launch something."];
  const end = prog(t, 10400, 11000);
  return (
    <div className="axr-vs axr-vs--title">
      <div className="axr-vs__glow" />
      <div style={{ opacity: 1 - end }}>
        <h2 className="axr-vs__h" style={rise(inn(t, 0))}>
          Lo que te llevas
        </h2>
        {items.map((it, i) => (
          <div key={it.k} className="axr-vs__take" style={{ left: 60 + i * 295, width: 275, ...pop(inn(t, 600 + i * 500, 500)) }}>
            <b>{it.k}</b>
            <small>{it.v}</small>
            <i>✓</i>
          </div>
        ))}
      </div>
      {t > 11000 && (
        <div className="axr-vs__tagline">
          {tag.map((s, i) => (
            <span key={s} style={rise(inn(t, 11000 + i * 450, 500), 22)}>
              {s}
            </span>
          ))}
          <em style={rise(inn(t, 12800, 500))}>
            <BrandMark size={14} /> ActiveXRemote · 45 MIN CHALLENGE
          </em>
        </div>
      )}
    </div>
  );
}

export const LANDING_SCENES: Record<string, (p: SceneProps) => ReactNode> = {
  intro: Intro,
  resultado: Resultado,
  herramientas: Herramientas,
  cuentas: Cuentas,
  kit: Kit,
  brief: Brief,
  "claude-proyecto": ClaudeProyecto,
  "claude-mapa": ClaudeMapa,
  "claude-bloques": ClaudeBloques,
  "claude-titulares": ClaudeTitulares,
  "framer-ai": FramerAi,
  "framer-estilo": FramerEstilo,
  "framer-formulario": FramerFormulario,
  "cal-reservas": CalReservas,
  publicar: Publicar,
  "gtm-instalar": GtmInstalar,
  "gtm-etiquetas": GtmEtiquetas,
  cookies: Cookies,
  rendimiento: Rendimiento,
  errores: Errores,
  prueba: Prueba,
  embudo: Embudo,
  cierre: Cierre,
};
