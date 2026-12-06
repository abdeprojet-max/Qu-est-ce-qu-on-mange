import { CUISINE_EMOJI, CUISINE_LABELS } from '../data/labels';
import { RECIPES, RECIPES_BY_ID } from '../data/recipes';
import type { Cuisine, Recipe } from '../data/types';
import { RecipeVisual } from './RecipeVisual';

const CUISINES = Object.keys(CUISINE_LABELS) as Cuisine[];

/** Bande « catégories » : une tuile par cuisine. */
export function CuisineStrip({ onPick }: { onPick: (c: Cuisine) => void }) {
  return (
    <section className="cuisine-strip" aria-labelledby="cuisines-title">
      <div className="section-head">
        <div>
          <p className="eyebrow">Cuisines du monde</p>
          <h2 id="cuisines-title">Voyagez dans l’assiette</h2>
        </div>
      </div>
      <div className="cuisine-tiles">
        {CUISINES.map((c) => (
          <button key={c} className={`cuisine-tile c-${c}`} onClick={() => onPick(c)}>
            <span className="cuisine-plate" aria-hidden>
              {CUISINE_EMOJI[c]}
            </span>
            <strong>{CUISINE_LABELS[c]}</strong>
            <small>{RECIPES.filter((r) => r.cuisine === c).length} recettes</small>
          </button>
        ))}
      </div>
    </section>
  );
}

const SPOTLIGHT = ['colombo-poulet', 'pizza-margherita'];

/** Bandeau vert foncé qui invite à parcourir le catalogue. */
export function ExploreBand({ onExplore, onOpen }: { onExplore: () => void; onOpen: (r: Recipe) => void }) {
  const picks = SPOTLIGHT.map((id) => RECIPES_BY_ID[id]).filter(Boolean);
  return (
    <section className="explore-band" aria-labelledby="explore-title">
      <div className="explore-text">
        <p className="explore-kicker">Des idées pour tous les jours</p>
        <h2 id="explore-title">
          Manger sain,
          <br />
          <span>tout simplement.</span>
        </h2>
        <p>
          {RECIPES.length} recettes africaines, antillaises, orientales, asiatiques, italiennes, indiennes et latino, avec les
          portions calculées pour votre objectif.
        </p>
        <button className="pill yellow" onClick={onExplore}>
          Explorer les recettes <span aria-hidden>→</span>
        </button>
      </div>
      <div className="explore-cards">
        {picks.map((r) => (
          <button key={r.id} className="mini-card" onClick={() => onOpen(r)}>
            <RecipeVisual recipe={r} size="thumb" />
            <span>
              <small>
                ⏱ {r.prepMinutes} min · {r.nutrition.kcal} kcal
              </small>
              <strong>{r.name}</strong>
              <span className="mini-cta">Voir la recette</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
