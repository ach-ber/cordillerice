# CordillerICE

Site du projet étudiant CordillerICE (expédition glaciologique dans les Andes, 2022-2023).
Site statique [Astro](https://astro.build), bilingue FR/EN, hébergé sur GitHub Pages.

## Développer

```bash
npm install && npm run dev      # http://localhost:4321
npm run build                   # génère dist/
```

## Où modifier quoi

| Quoi | Où |
|---|---|
| Textes de l'interface (FR/EN) | `src/i18n/ui.ts` |
| E-mail, Instagram, lien carte ArcGIS | `src/data/site.ts` |
| Points de la carte | champ `coords` de chaque carnet |
| Équipe | `src/data/equipe.ts` |
| Partenaires (logos) | `src/assets/partenaires/` + `src/data/partenaires.ts` |
| Carnets de bord | `src/content/carnets/NN/` |
| Publications (import Instagram) | `src/content/publications/AAAA-MM-JJ/` |

### Ajouter un carnet de bord

Créer `src/content/carnets/26/` avec les images et un `index.md` :

```yaml
---
numero: 26
date: 2023-07-01
coords: [-9.53, -77.53]   # position sur la carte [latitude, longitude]
lieu: "Huaraz"
couverture: ./couverture.webp
pages:
  - ./page-1.webp
  - ./page-2.webp
---
```

Un carnet sans `pages` apparaît dans la frise avec la mention « Photos à venir ».
Les images sont optimisées automatiquement au build (formats et tailles responsive).

### Ajouter une publication

Créer `src/content/publications/2023-07-15/` avec les images et un `index.md` (la légende va sous le frontmatter) :

```yaml
---
date: 2023-07-15
images:
  - ./1.webp
  - ./2.webp
---

Texte de la légende…
```

### Ajouter une langue

1. Ajouter le code dans `astro.config.mjs` (`i18n.locales`) et dans `languages` de `src/i18n/ui.ts`.
2. Ajouter le dictionnaire complet dans `ui.ts` (TypeScript signale les clés manquantes).
3. Ajouter la traduction des champs `domaine`, `titre`, `texte` dans `src/data/equipe.ts`.

Les pages sont générées automatiquement pour chaque langue (FR à la racine, `/en/…`, etc.).

## Déploiement

Chaque push sur `main` déploie le site via GitHub Actions (`.github/workflows/deploy.yml`).

- **Activer Pages** : Settings → Pages → Source : *GitHub Actions*.
- **Formulaire de contact (EmailJS)** : Settings → Secrets and variables → Actions → onglet *Variables* :
  `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`. Sans elles, la page Contact affiche seulement l'e-mail.
- **Domaine personnalisé** : Settings → Pages → Custom domain, puis chez le registrar :
  - domaine racine : 4 enregistrements `A` vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` ;
  - `www` : `CNAME` vers `ach-ber.github.io`.
  Cocher ensuite *Enforce HTTPS*. Les liens du site s'adaptent automatiquement au nouveau domaine.
