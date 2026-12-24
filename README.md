# PSC - Piloter Sa Carrière

Prototype de site vitrine statique et responsive en français.

## Démarrage

Ouvrir `index.html` dans un navigateur moderne, ou lancer un serveur local :

```bash
python3 -m http.server 8000
```

Puis visiter http://localhost:8000.

## Structure

- `index.html` : contenu sémantique et sections.
- `styles.css` : identité visuelle, composants, mises en page responsives.
- `script.js` : menu mobile, onglets du cockpit fictif, sélection d'objectif et export du plan.

Aucun framework, CDN ou service API n'est nécessaire. Le prototype fonctionne localement et ne transmet ni ne conserve les choix de l'utilisateur.

## Périmètre

La direction artistique (vert forêt, crème, vert clair, logo typographique) est une proposition à valider. Les modules et exemples du cockpit sont des concepts de produit, non un engagement de livraison. Les données illustrant le cockpit sont fictives.

Le diagnostic est un exemple de logique locale. Il n'est ni un moteur d'analyse personnalisé ni une intégration au backend PSC. Aucun compte, formulaire de contact, collecte, authentification ou publication n'est mis en place. Avant un déploiement public, valider le périmètre produit, le logo officiel, les contenus et mentions légales applicables, et intégrer les liens vers l'application réelle.
