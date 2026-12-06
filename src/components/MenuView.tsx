import { useEffect, useState } from 'react';
import { CUISINE_LABELS, MEAL_LABELS, MEAL_ORDER } from '../data/labels';
import { RECIPES_BY_ID } from '../data/recipes';
import type { MealType } from '../data/types';
import { today } from '../lib/appData';
import { dayNutrition, weekRanges, type Plan } from '../lib/planner';
import { RecipeVisual } from './RecipeVisual';

interface Props {
  plan: Plan;
  dailyKcal: number;
  onOpen: (dayIndex: number, meal: MealType) => void;
  onSwap: (dayIndex: number, meal: MealType) => void;
}

export function formatDay(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', opts);
}

/** « 6 – 12 déc. » */
export function formatRange(from: string, to: string): string {
  const a = formatDay(from, { day: 'numeric', month: 'short' });
  const b = formatDay(to, { day: 'numeric', month: 'short' });
  return a === b ? a : `${a} – ${b}`;
}

export function MenuView({ plan, dailyKcal, onOpen, onSwap }: Props) {
  const now = today();
  const weeks = weekRanges(plan.days.length);
  const todayIndex = plan.days.findIndex((d) => d.date === now);
  const initialWeek = todayIndex >= 0 ? Math.floor(todayIndex / 7) : 0;
  const [week, setWeek] = useState(initialWeek);

  // Nouveau menu : on revient sur la semaine en cours.
  const firstDate = plan.days[0]?.date;
  useEffect(() => setWeek(initialWeek), [firstDate, plan.days.length, initialWeek]);

  const [start, end] = weeks[Math.min(week, weeks.length - 1)] ?? [0, 0];

  return (
    <section className="menu" aria-labelledby="menu-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Votre programme</p>
          <h2 id="menu-title">
            {plan.days.length} jour{plan.days.length > 1 ? 's' : ''} de repas
          </h2>
        </div>
        {weeks.length > 1 && (
          <div className="week-tabs" role="tablist" aria-label="Semaines">
            {weeks.map(([a, b], i) => (
              <button
                key={a}
                role="tab"
                aria-selected={i === week}
                className={i === week ? 'active' : ''}
                onClick={() => setWeek(i)}
              >
                <strong>Semaine {i + 1}</strong>
                <small>{formatRange(plan.days[a].date, plan.days[b - 1].date)}</small>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="days">
        {plan.days.slice(start, end).map((day, k) => {
          const di = start + k;
          const kcal = Math.round(dayNutrition(day).kcal);
          const isToday = day.date === now;
          return (
            <section key={day.date} className={`day ${isToday ? 'today' : ''}`} aria-labelledby={`day-${di}`}>
              <header className="day-header">
                <div className="day-date">
                  <span className="day-num">{formatDay(day.date, { day: '2-digit' })}</span>
                  <span className="day-name">
                    <h3 id={`day-${di}`}>
                      {formatDay(day.date, { weekday: 'long' })}
                      <span className="sr-only"> {formatDay(day.date, { day: 'numeric', month: 'long' })}</span>
                    </h3>
                    <small>{isToday ? 'Aujourd’hui' : formatDay(day.date, { month: 'long' })}</small>
                  </span>
                </div>
                <span className="kcal-pill" title="Par personne">
                  🔥 {kcal} / {dailyKcal} kcal
                </span>
              </header>
              <div className="cards">
                {MEAL_ORDER.filter((m) => m in day.meals).map((m) => {
                  const pm = day.meals[m];
                  const r = pm ? RECIPES_BY_ID[pm.recipeId] : null;
                  if (!r || !pm) {
                    return (
                      <article key={m} className="card empty">
                        <p className="card-meal">{MEAL_LABELS[m]}</p>
                        <p>Aucune recette ne correspond à vos critères pour ce repas.</p>
                        <button className="pill" onClick={() => onSwap(di, m)}>
                          Réessayer
                        </button>
                      </article>
                    );
                  }
                  return (
                    <article key={m} className={`card meal-${m}`}>
                      <p className="card-meal">{MEAL_LABELS[m]}</p>
                      <h4>
                        <button className="card-title" onClick={() => onOpen(di, m)}>
                          {r.name}
                        </button>
                      </h4>
                      <RecipeVisual recipe={r}>
                        <span className="floating-badge">⏱ {r.prepMinutes} min</span>
                      </RecipeVisual>
                      <div className="card-meta">
                        <span>{CUISINE_LABELS[r.cuisine]}</span>
                        <span>{Math.round(r.nutrition.kcal * pm.portion)} kcal</span>
                        <span>{Math.round(r.nutrition.proteines * pm.portion)} g prot.</span>
                      </div>
                      <div className="card-actions">
                        <button className="pill dark grow" onClick={() => onOpen(di, m)}>
                          Voir la recette <span aria-hidden>→</span>
                        </button>
                        <button
                          className="round"
                          title="Changer ce plat"
                          aria-label={`Changer le ${MEAL_LABELS[m].toLowerCase()} du ${formatDay(day.date)}`}
                          onClick={() => onSwap(di, m)}
                        >
                          ↻
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {weeks.length > 1 && week < weeks.length - 1 && (
        <div className="week-next">
          <button className="pill dark" onClick={() => { setWeek(week + 1); document.getElementById('menu-title')?.scrollIntoView({ behavior: 'smooth' }); }}>
            Semaine {week + 2} <span aria-hidden>→</span>
          </button>
        </div>
      )}
    </section>
  );
}
