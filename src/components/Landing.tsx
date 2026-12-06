import { useEffect, useState } from 'react';
import { CUISINE_EMOJI, CUISINE_LABELS, MEAL_LABELS } from '../data/labels';
import { RECIPES, RECIPES_BY_ID } from '../data/recipes';
import type { Cuisine, MealType } from '../data/types';
import { RecipeVisual } from './RecipeVisual';

interface Props {
  onSignup: () => void;
  onLogin: () => void;
}

const CUISINES = Object.keys(CUISINE_LABELS) as Cuisine[];

/** Plats qui défilent dans le bol de l'accueil. */
const SHOWCASE = ['colombo-poulet', 'yassa-poulet', 'pad-thai', 'pizza-margherita', 'tajine-poulet-citron', 'chana-masala'];

/** Une journée d'exemple pour montrer à quoi ressemble un menu. */
const SAMPLE_DAY: [MealType, string, number][] = [
  ['petit-dejeuner', 'pancakes-avoine', 420],
  ['dejeuner', 'colombo-poulet', 840],
  ['diner', 'chana-masala', 690],
];

const STEPS = [
  { icon: '🎯', title: 'Dites-nous qui vous êtes', text: 'Objectif (perte de poids, équilibre, prise de masse), régime, allergies, cuisines préférées et nombre de personnes.' },
  { icon: '📅', title: 'Recevez vos menus', text: 'Petit-déjeuner, déjeuner et dîner, de 1 jour à 1 mois. Un plat ne vous plaît pas ? Changez-le d’un clic.' },
  { icon: '🛒', title: 'Faites vos courses', text: 'La liste est prête, rangée par rayon, avec les quantités exactes. Pour tout le mois ou semaine par semaine.' },
];

const FEATURES = [
  { icon: '🔥', title: 'Portions calculées', text: 'Les quantités s’adaptent à vos besoins en calories, calculés à partir de votre profil.' },
  { icon: '🥦', title: 'Tous les régimes', text: 'Végétarien, végan, sans porc, sans poisson, sans gluten, sans lactose, sans arachide…' },
  { icon: '📈', title: 'Suivi nutrition et poids', text: 'Calories, protéines, glucides et lipides chaque jour, et la courbe de votre poids.' },
  { icon: '📱', title: 'Sur tous vos appareils', text: 'Vos menus, votre liste de courses et votre profil vous suivent du téléphone à l’ordinateur.' },
];

export function Landing({ onSignup, onLogin }: Props) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % SHOWCASE.length), 3500);
    return () => clearInterval(t);
  }, []);
  const dish = RECIPES_BY_ID[SHOWCASE[i]];

  return (
    <div className="app landing">
      <header className="header">
        <span className="logo">
          QU’EST-CE QU’ON <span>MANGE&nbsp;?</span>
        </span>
        <nav className="nav landing-nav" aria-label="Sections">
          <a href="#comment">Comment ça marche</a>
          <a href="#cuisines">Cuisines</a>
        </nav>
        <button className="pill login-btn" onClick={onLogin}>
          Se connecter
        </button>
        <button className="pill dark account" onClick={onSignup}>
          Créer un compte
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Menus · Portions · Liste de courses</p>
            <h1>
              BIEN <span className="emoji" aria-hidden>😋</span> MANGER.
              <br />
              SANS <span className="emoji" aria-hidden>🤔</span> Y PENSER.
            </h1>
            <p className="lead">
              Fini le casse-tête du « qu’est-ce qu’on mange ce soir ? ». L’app compose vos repas de 1 jour à 1 mois, adaptés à votre
              objectif et à votre régime, et prépare la liste de courses.
            </p>
            <div className="landing-cta">
              <button className="pill dark big" onClick={onSignup}>
                Créer mon compte gratuit <span aria-hidden>→</span>
              </button>
              <button className="link-button" onClick={onLogin}>
                Déjà inscrit ? <strong>Se connecter</strong>
              </button>
            </div>
            <ul className="trust">
              <li>✓ Gratuit</li>
              <li>✓ {RECIPES.length} recettes</li>
              <li>✓ 7 cuisines du monde</li>
            </ul>
          </div>

          <div className="hero-art">
            <div className="blob" aria-hidden />
            <span className="decor d1" aria-hidden>🌿</span>
            <span className="decor d2" aria-hidden>🌶️</span>
            <span className="decor d3" aria-hidden>🧄</span>
            <span className="decor d4" aria-hidden>🫒</span>
            <span className="decor d5" aria-hidden>🍋</span>
            <span className="decor d6" aria-hidden>🌿</span>
            {dish && (
              <button className="hero-plate" onClick={onSignup} aria-label={`${dish.name} : créez un compte pour voir la recette`}>
                <RecipeVisual key={dish.id} recipe={dish} size="banner" />
                <span className="hero-caption">
                  <small>{CUISINE_LABELS[dish.cuisine]}</small>
                  {dish.name}
                </span>
              </button>
            )}
          </div>
        </section>

        <section id="comment" className="how">
          <div className="section-head">
            <div>
              <p className="eyebrow">Comment ça marche</p>
              <h2>Trois étapes, et c’est réglé</h2>
            </div>
          </div>
          <ol className="steps-grid">
            {STEPS.map((s, n) => (
              <li key={s.title}>
                <span className="step-badge">{n + 1}</span>
                <span className="step-icon" aria-hidden>
                  {s.icon}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="sample" aria-labelledby="sample-title">
          <div className="sample-text">
            <p className="eyebrow">Un exemple de journée</p>
            <h2 id="sample-title">Votre menu, prêt en un clic</h2>
            <p className="muted">
              Ici pour un objectif « équilibre » à 2 000 kcal. Avec votre compte, les portions sont calculées pour vous et toute la
              famille.
            </p>
            <button className="pill dark" onClick={onSignup}>
              Générer mes menus <span aria-hidden>→</span>
            </button>
          </div>
          <div className="sample-day">
            {SAMPLE_DAY.map(([meal, id, kcal]) => {
              const r = RECIPES_BY_ID[id];
              if (!r) return null;
              return (
                <article key={id} className="sample-meal">
                  <RecipeVisual recipe={r} size="thumb" />
                  <span>
                    <small>{MEAL_LABELS[meal]}</small>
                    <strong>{r.name}</strong>
                    <em>
                      {CUISINE_LABELS[r.cuisine]} · {kcal} kcal · ⏱ {r.prepMinutes} min
                    </em>
                  </span>
                </article>
              );
            })}
          </div>
        </section>

        <section className="features" aria-label="Fonctionnalités">
          {FEATURES.map((f) => (
            <article key={f.title}>
              <span aria-hidden>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </section>

        <section id="cuisines" className="cuisine-strip" aria-labelledby="cuisines-title">
          <div className="section-head">
            <div>
              <p className="eyebrow">Cuisines du monde</p>
              <h2 id="cuisines-title">Voyagez dans l’assiette</h2>
            </div>
          </div>
          <div className="cuisine-tiles">
            {CUISINES.map((c) => (
              <button key={c} className={`cuisine-tile c-${c}`} onClick={onSignup}>
                <span className="cuisine-plate" aria-hidden>
                  {CUISINE_EMOJI[c]}
                </span>
                <strong>{CUISINE_LABELS[c]}</strong>
                <small>{RECIPES.filter((r) => r.cuisine === c).length} recettes</small>
              </button>
            ))}
          </div>
        </section>

        <section className="explore-band" aria-labelledby="join-title">
          <div className="explore-text">
            <p className="explore-kicker">Prêt à passer à table&nbsp;?</p>
            <h2 id="join-title">
              Créez votre compte,
              <br />
              <span>on s’occupe du reste.</span>
            </h2>
            <p>Inscription gratuite en 30 secondes avec votre e-mail. Vos menus et votre liste de courses vous attendent.</p>
            <button className="pill yellow" onClick={onSignup}>
              Créer mon compte <span aria-hidden>→</span>
            </button>
          </div>
          <div className="explore-cards">
            {['tajine-agneau-pruneaux', 'poisson-sauce-chien'].map((id) => {
              const r = RECIPES_BY_ID[id];
              if (!r) return null;
              return (
                <button key={id} className="mini-card" onClick={onSignup}>
                  <RecipeVisual recipe={r} size="thumb" />
                  <span>
                    <small>
                      ⏱ {r.prepMinutes} min · {CUISINE_LABELS[r.cuisine]}
                    </small>
                    <strong>{r.name}</strong>
                    <span className="mini-cta">Voir la recette</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>Qu’est-ce qu’on mange ?</strong> · Valeurs nutritionnelles indicatives, qui ne remplacent pas l’avis d’un professionnel
          de santé.
        </p>
      </footer>
    </div>
  );
}
