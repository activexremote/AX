"use client";

import { CATEGORIES } from "@/lib/challenges/catalog";
import { CHALLENGES_GENERAL, PROGRAMAS, challengeDe, challengesAnunciables, courseDeChallenge } from "@/lib/banners/producto";
import type { BanCopy } from "@/lib/i18n/banners";
import type { AdCourse } from "@/lib/supabase/types";

// ══════════════════════════════════════════════════════════
//  ¿Qué anunciamos?
//
//  Un programa de la escuela, los 45 MIN CHALLENGES en general o un challenge
//  concreto. Manda el valor en el campo «course» del formulario.
// ══════════════════════════════════════════════════════════

export function ElegirProducto({ copy, locale, value, onChange }: { copy: BanCopy; locale: string; value: AdCourse; onChange: (c: AdCourse) => void }) {
  const uno = challengeDe(value);
  const lista = challengesAnunciables();
  const en = locale === "en";

  return (
    <div className="axr-ban-prod">
      <input type="hidden" name="course" value={value} />

      <small className="axr-ban-prod__group">{copy.courseGroupSchool}</small>
      <div className="axr-ban-choices" role="radiogroup" aria-label={copy.courseGroupSchool}>
        {PROGRAMAS.map((c) => (
          <label key={c} className={`axr-ban-choice axr-ban-choice--${c}${value === c ? " is-on" : ""}`}>
            <input type="radio" name="course-pick" checked={value === c} onChange={() => onChange(c)} />
            <strong>{copy.course[c]}</strong>
            <small>{copy.courseHint[c]}</small>
          </label>
        ))}
      </div>

      <small className="axr-ban-prod__group">{copy.courseGroupChallenges}</small>
      <div className="axr-ban-choices axr-ban-choices--2" role="radiogroup" aria-label={copy.courseGroupChallenges}>
        <label className={`axr-ban-choice axr-ban-choice--challenges${value === CHALLENGES_GENERAL ? " is-on" : ""}`}>
          <input type="radio" name="course-pick" checked={value === CHALLENGES_GENERAL} onChange={() => onChange(CHALLENGES_GENERAL)} />
          <strong>{copy.course.challenges}</strong>
          <small>{copy.courseHint.challenges}</small>
        </label>
        <label className={`axr-ban-choice axr-ban-choice--challenges${uno ? " is-on" : ""}`}>
          <input type="radio" name="course-pick" checked={Boolean(uno)} onChange={() => onChange(courseDeChallenge(lista[0].slug))} />
          <strong>{copy.courseOne}</strong>
          <small>{copy.courseOneHint}</small>
        </label>
      </div>

      {uno ? (
        <div className="axr-ban-prod__list" role="radiogroup" aria-label={copy.courseOnePick}>
          {lista.map((ch) => {
            const v = courseDeChallenge(ch.slug);
            return (
              <label key={ch.slug} className={`axr-ban-prod__ch${value === v ? " is-on" : ""}`} style={{ ["--c" as string]: CATEGORIES[ch.category].color }}>
                <input type="radio" name="course-one" checked={value === v} onChange={() => onChange(v)} />
                <b>{String(ch.n).padStart(2, "0")}</b>
                <span>
                  <strong>{en ? ch.title_en : ch.title}</strong>
                  <small>
                    {en ? CATEGORIES[ch.category].short_en : CATEGORIES[ch.category].short} · {ch.tools.slice(0, 3).join(", ")}
                  </small>
                </span>
              </label>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
