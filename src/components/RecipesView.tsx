import { useMemo, useState } from 'react';
import { CUISINE_EMOJI, CUISINE_LABELS, MEAL_LABELS, MEAL_ORDER } from '../data/labels';
import { RECIPES } from '../data/recipes';
import type { Cuisine, MealType, Recipe } from '../data/types';
import { isRecipeAllowed, normalize, type Settings } from '../lib/planner';
import { RecipeVisual } from './RecipeVisual';

interface Props {
  settings: Settings;
  cuisine: Cuisine | null;
  onCuisine: (c: Cuisine | null) => void;
  onOpen: (recipe: Recipe) => void;
}

const PAGE = 12;

export function RecipesView({ settings, cuisine, onCuisine, onOpen }: Props) {
  const [query, setQuery] = useState('');
  const [meal, setMeal] = useState<MealType | ''>('');
  const [onlyMine, setOnlyMine] = useState(settings.restrictions.length > 0);
  const [shown, setShown] = useState(PAGE);

  const results = useMemo(() => {
    const q = normalize(query);
    return RECIPES.filter(
      (r) =>
        (!cuisine || r.cuisine === cuisine) &&
        (!meal || r.mealTypes.includes(meal)) &&
        (!onlyMine || isRecipeAllowed(r, { ...settings, maxPrepMinutes: null })) &&
        (!q || normalize(r.name).includes(q) || r.ingredients.some(([n]) => normalize(n).includes(q))),
    ).sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  }, [query, meal, cuisine, onlyMine, settings]);

  const reset = () => setShown(PAGE);

  return (
    <div className="recipes-page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Toutes les recettes</p>
          <h1>Envie de quoi aujourd’hui&nbsp;?</h1>
          <p className="muted">
            {RECIPES.length} recettes de 7 cuisines. Cherchez un plat ou un ingrédient que vous avez déjà dans le frigo.
          </p>
        </div>
      </div>

      <div className="recipe-filters">
        <label className="search">
          <span className="sr-only">Rechercher</span>
          <span aria-hidden>🔍</span>
          <input
            type="search"
            placeholder="Poulet, lentilles, colombo…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              reset();
            }}
          />
        </label>
        <select
          aria-label="Type de repas"
          value={meal}
          onChange={(e) => {
            setMeal(e.target.value as MealType | '');
            reset();
          }}
        >
          <option value="">Tous les repas</option>
          {MEAL_ORDER.map((m) => (
            <option key={m} value={m}>
              {MEAL_LABELS[m]}
            </option>
          ))}
        </select>
        {settings.restrictions.length > 0 && (
          <label className="switch-label">
            <input
              type="checkbox"
              checked={onlyMine}
              onChange={(e) => {
                setOnlyMine(e.target.checked);
                reset();
              }}
            />
            Compatibles avec mon régime
          </label>
        )}
      </div>

      <div className="cuisine-chips" role="group" aria-label="Cuisines">
        <button className={!cuisine ? 'active' : ''} aria-pressed={!cuisine} onClick={() => { onCuisine(null); reset(); }}>
          Toutes
        </button>
        {(Object.keys(CUISINE_LABELS) as Cuisine[]).map((c) => (
          <button key={c} className={cuisine === c ? 'active' : ''} aria-pressed={cuisine === c} onClick={() => { onCuisine(c); reset(); }}>
            <span aria-hidden>{CUISINE_EMOJI[c]}</span> {CUISINE_LABELS[c]}
          </button>
        ))}
      </div>

      <p className="muted small" aria-live="polite">
        {results.length} recette{results.length > 1 ? 's' : ''}
      </p>

      {results.length === 0 ? (
        <p className="panel muted">Aucune recette ne correspond. Essayez un autre mot ou une autre cuisine.</p>
      ) : (
        <div className="recipe-grid-list">
          {results.slice(0, shown).map((r, i) => (
            <RecipeCard key={r.id} recipe={r} highlight={i === 4} onOpen={() => onOpen(r)} />
          ))}
        </div>
      )}

      {shown < results.length && (
        <div className="week-next">
          <button className="pill" onClick={() => setShown(shown + PAGE)}>
            Voir plus de recettes ({results.length - shown})
          </button>
        </div>
      )}
    </div>
  );
}

export function RecipeCard({ recipe: r, highlight = false, onOpen }: { recipe: Recipe; highlight?: boolean; onOpen: () => void }) {
  return (
    <article className={`recipe-tile ${highlight ? 'highlight' : ''}`}>
      <h3>
        <button className="card-title" onClick={onOpen}>
          {r.name}
        </button>
      </h3>
      {highlight && <p className="tile-desc">{r.steps[0]}</p>}
      <RecipeVisual recipe={r}>
        <span className="floating-badge">⏱ {r.prepMinutes} min</span>
        <span className="floating-badge left">{CUISINE_LABELS[r.cuisine]}</span>
      </RecipeVisual>
      <button className="tile-cta" onClick={onOpen}>
        Voir la recette complète
        <span className="tile-cta-icon" aria-hidden>
          →
        </span>
      </button>
    </article>
  );
}
