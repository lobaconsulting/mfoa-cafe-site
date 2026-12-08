# Mfoa — café de spécialité & brunch (maquette)

Site vitrine de démonstration pour un café de spécialité fictif à Poto-Poto, Brazzaville.
Réalisé avec **Vite + React**, sans dépendance d'interface : un seul fichier de styles
(`src/index.css`) et une seule page (`src/App.jsx`).

**En ligne :** https://mfoa.lobaconsulting.fr/ — voir [`DEPLOY.md`](DEPLOY.md) pour le déploiement.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
npm run preview  # sert dist/ en local
```

## Contenu

- Héros, bandeau défilant, présentation du café, carte à onglets accessibles (Cafés / Brunch / Pâtisseries),
  galerie, histoire + chiffres, témoignages, horaires, adresse et contact WhatsApp.
- Prix en francs CFA, horaires et lieu **fictifs** : c'est une maquette.
- Accessibilité : lien d'évitement, onglets `role="tab"` avec navigation clavier, focus visible,
  `prefers-reduced-motion` respecté.

## Images

Les quatre visuels (`public/images/`) ont été **générés par IA** pour la maquette. Ils ne représentent
pas un établissement réel et ne doivent pas être présentés comme des photographies du lieu.

## Structure

```
index.html          métadonnées FR, polices Fraunces + Manrope
src/App.jsx         la page et ses données
src/index.css       jetons de design + styles
public/images/      hero.jpg, brunch.jpg, latte.jpg, patisserie.jpg (IA)
PRODUCT.md          brief produit (contexte, positionnement, principes)
DEPLOY.md           hébergement et procédure de mise en ligne
deploy/             docker-compose.yml du conteneur nginx (versionné)
scripts/deploy.ps1  build + envoi + vérification, en une commande
```
