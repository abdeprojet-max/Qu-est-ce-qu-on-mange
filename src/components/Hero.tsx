import { DURATIONS, durationLabel, GOALS, MEAL_LABELS, MEAL_ORDER } from '../data/labels';
import type { MealType, Recipe } from '../data/types';
import type { Settings } from '../lib/planner';
import { RecipeVisual } from './RecipeVisual';

interface Props {
  settings: Settings;
  onChange: (s: Settings) => void;
  onGenerate: () => void;
  onPreferences: () => void;
  dirty: boolean;
  featured: Recipe | null;
  onOpenFeatured: () => void;
}

const MEAL_ICON: Record<MealType, string> = { 'petit-dejeuner': '☕', dejeuner: '🍽️', diner: '🌙' };

export function Hero({ settings: s, onChange, onGenerate, onPreferences, dirty, featured, onOpenFeatured }: Props) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="eyebrow">Menus · Portions · Liste de courses</p>
        <h1>
          BIEN <span className="emoji" aria-hidden>😋</span> MANGER.
          <br />
          SANS <span className="emoji" aria-hidden>🤔</span> Y PENSER.
        </h1>
        <p className="lead">
          Des repas africains, antillais, orientaux, asiatiques, italiens et d’ailleurs, de 1 jour à 1 mois, adaptés à votre objectif ({GOALS[s.goal].label.toLowerCase()},{' '}
          {s.dailyKcal} kcal/jour), avec la liste de courses prête.
        </p>

        <form
          className="quickbar"
          onSubmit={(e) => {
            e.preventDefault();
            onGenerate();
          }}
        >
          <label>
            <span>Durée</span>
            <select value={s.days} onChange={(e) => onChange({ ...s, days: Number(e.target.value) })}>
              {DURATIONS.map((n) => (
                <option key={n} value={n}>
                  {durationLabel(n)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Personnes</span>
            <select value={s.people} onChange={(e) => onChange({ ...s, people: Number(e.target.value) })}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} pers.
                </option>
              ))}
            </select>
          </label>
          <button type="submit" className="pill dark">
            {dirty ? 'Générer' : 'Nouveaux menus'}
          </button>
        </form>
        <div className="meal-toggles" role="group" aria-label="Repas à prévoir">
          <span>Repas :</span>
          {MEAL_ORDER.map((m) => {
            const on = s.meals.includes(m);
            return (
              <button
                key={m}
                type="button"
                className={on ? 'on' : ''}
                aria-pressed={on}
                onClick={() => {
                  const next = on ? s.meals.filter((x) => x !== m) : MEAL_ORDER.filter((x) => x === m || s.meals.includes(x));
                  if (next.length) onChange({ ...s, meals: next });
                }}
              >
                <span aria-hidden>{on ? '✓' : MEAL_ICON[m]}</span> {MEAL_LABELS[m]}
              </button>
            );
          })}
        </div>
        <button className="link-button" onClick={onPreferences}>
          Cuisines, régime, allergies, repas… <strong>Toutes les préférences →</strong>
        </button>
      </div>

      <div className="hero-art">
        <div className="blob" aria-hidden />
        <span className="decor d1" aria-hidden>🌿</span>
        <span className="decor d2" aria-hidden>🌶️</span>
        <span className="decor d3" aria-hidden>🧄</span>
        <span className="decor d4" aria-hidden>🫒</span>
        <span className="decor d5" aria-hidden>🍋</span>
        <span className="decor d6" aria-hidden>🌿</span>
        {featured && (
          <button className="hero-plate" onClick={onOpenFeatured} aria-label={`Voir la recette : ${featured.name}`}>
            <RecipeVisual recipe={featured} size="banner" />
            <span className="hero-caption">
              <small>Au menu aujourd’hui</small>
              {featured.name}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
