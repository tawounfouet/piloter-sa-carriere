# PSC - Piloter Sa Carrière

Site vitrine en français, démonstrateur responsive, HTML5 / CSS3 / JavaScript natifs. Cette V2 adopte une direction artistique éditoriale inspirée du démonstrateur [demo-crp](https://github.com/tawounfouet/demo-crp), avec une identité propre à PSC et un contenu orienté trajectoire professionnelle.

## Démarrage

Ouvrir `index.html` dans un navigateur moderne, ou lancer un serveur local à la racine :

```bash
python3 -m http.server 8000
```

Puis visiter http://localhost:8000.

## Structure

- `index.html` : contenu sémantique, métadonnées SEO, cockpit fictif, ressources, démonstration et FAQ.
- `styles.css` : design system vert forêt / crème / sauge, palette secondaire, composants, grilles et responsive.
- `script.js` : navigation mobile, progression de lecture, section active, cockpit interactif, filtres de ressources, choix d’objectif, export du plan local et FAQ.

Aucun framework, CDN, API, police distante ou étape de compilation. Le prototype fonctionne localement et ne transmet ni ne conserve les choix de l’utilisateur.

## Contenu et fonctionnalités

- Proposition de valeur : comprendre son parcours, choisir une direction, agir.
- Aperçu du cockpit avec quatre vues et des données fictives.
- Cinq modules de produit envisagés, et non annoncés comme disponibles.
- Méthode de pilotage en quatre étapes.
- Six fiches pratiques rédigées pour PSC, filtrables par sujet.
- Démonstration du premier plan d’action : quatre objectifs, trois actions par objectif, export texte.
- FAQ accessible via les éléments HTML `details`.

## Périmètre et mise en production

L’identité visuelle est une proposition à valider. Le cockpit présenté et le diagnostic sont des démonstrations, pas des intégrations au backend PSC. Aucun compte, formulaire de contact, collecte ni authentification n'est mis en place.

Avant une publication officielle, valider le périmètre produit, le logo officiel, les contenus, les mentions légales et les liens vers l’application réelle. Prévoir une vérification navigateur et accessibilité avant déploiement public.

## Référence créative

La structure éditoriale, la navigation et la palette contrastée s’inspirent du travail réalisé pour CRP. Aucun contenu scientifique ou identité graphique CRP n’est repris. Les illustrations schématiques des fiches sont réalisées en CSS et les éléments du cockpit sont du HTML interactif.

## Vérification locale

Avec Node.js 20 ou plus récent :

```bash
node --check script.js
node --test tests/smoke.test.js
```

Les tests utilisent un DOM simulé pour contrôler les événements, les filtres, les changements d’état, les exports et les ancres HTML. Ils ne remplacent pas une validation visuelle dans un navigateur réel.
