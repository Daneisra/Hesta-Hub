<div align="center">
  <strong>HESTA</strong><br>
  <em>Un univers, plusieurs outils.</em><br>
  <a href="https://hesta.dannytech.fr/">Portail Hesta</a> ·
  <a href="https://cartehesta.dannytech.fr/">Carte Hesta</a> ·
  <a href="https://pahesta.dannytech.fr/">Système PA</a> ·
  <a href="https://codexhesta.dannytech.fr/">Hesta Codex</a>
</div>

# Hesta-Hub

[![Production](https://img.shields.io/badge/HESTA-en_ligne-c8aa67)](https://hesta.dannytech.fr/) [![Déploiement](https://github.com/Daneisra/Hesta-Hub/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Daneisra/Hesta-Hub/actions/workflows/deploy.yml) ![React 19](https://img.shields.io/badge/React-19-61dafb) ![Vite 8](https://img.shields.io/badge/Vite-8-646cff) ![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6) ![Site statique](https://img.shields.io/badge/Statique-sans_backend-c8aa67)

Portail central public de l'univers Hesta, disponible sur [hesta.dannytech.fr](https://hesta.dannytech.fr/). Il présente les applications indépendantes de l'écosystème et oriente vers la communauté. Le portail est statique : aucun backend ni compte n'est nécessaire.

Le candidat HL-013-A présente quatre applications accessibles depuis le portail, dans le même onglet. Chacune conserve son fonctionnement et ses permissions. Les contenus importés dans Hesta Codex sont principalement au statut « proposé » et réservés à l'administration MJ ; leur publication reste soumise à validation et à leurs permissions. Hesta Legends dispose d'une présentation statique à `/legends/`, compilée dans `dist/legends/index.html`. Le jeu reste accessible sur Discord. La mise en ligne de cette page attend l'approbation du propriétaire.

## Stack

- React, TypeScript et Vite.
- Compilation en fichiers statiques dans `dist/`.

## Développement

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run dev` lance le serveur Vite local. `npm run preview` permet de vérifier localement le contenu compilé de `dist/`.

## Déploiement

Le workflow [GitHub Actions](.github/workflows/deploy.yml) se lance automatiquement après un push sur `main` ; il peut aussi être lancé manuellement. Il installe les dépendances, exécute le lint et la compilation, puis synchronise `dist/` vers `/var/www/hesta/` sur le VPS. Il vérifie ensuite l'URL de production.

## Ajouter une application

Ajoutez un objet au tableau `applications` dans `src/App.tsx`. Chaque objet fournit un identifiant, une catégorie, le nom, une courte description, les fonctions principales, l'URL, le libellé du bouton, un monogramme et une couleur d'accent existante (`azure`, `violet` ou `bronze`). Une note d'accès facultative (`accessNote`) permet de préciser les restrictions de contenu. Le composant `ApplicationCard` et la grille responsive affichent automatiquement la nouvelle entrée.

Les liens vers Carte Hesta, Système PA et Hesta Codex sont des URL publiques directes. Le Hub centralise la communauté, l’accès au [Discord Hesta](https://discord.com/invite/a67SVZtZXk) et le support général via ses [Issues existantes](https://github.com/Daneisra/Hesta-Hub/issues). L’invitation générale a été confirmée par le responsable du projet. Les bugs propres à Carte Hesta utilisent [ses modèles de signalement](https://github.com/Daneisra/Carte-Hesta/issues/new/choose).

## Documentation

- [Roadmap globale de l'écosystème](ROADMAP.md)
- [Audit de la présentation GitHub des quatre projets](docs/GITHUB-PRESENTATION-AUDIT.md)
- [Audit transversal du 12 octobre 2026 et preuves de statut](docs/ECOSYSTEM-AUDIT-2026-10.md)
- [Architecture cible de Hesta Codex — référence de conception](docs/HESTA-CODEX-ARCHITECTURE.md)

La roadmap technique de chaque dépôt reste sa référence locale ; celle du Hub synthétise l'état global. Pour chaque évolution majeure, vérifier le code, les tests, la révision Git et la livraison du projet concerné, puis actualiser les statuts, les preuves et la date de synchronisation dans `ROADMAP.md`. Une fonctionnalité développée, testée, déployée et validée en usage réel correspond à quatre niveaux de preuve distincts. La [gouvernance de synchronisation](ROADMAP.md#gouvernance-et-synchronisation) précise la procédure, sans automatisation.

La sécurisation de Carte Hesta, son dépôt public, sa remise en production, sa CI et son Deploy manuel sont terminés. Son mécanisme systemd est installé ; le véritable redémarrage reste à observer. La prochaine grande étape est la reprise de l’intégration Codex ↔ Carte ↔ chronologie : inventaire des sources actuelles, qualification canonique, identifiants stables et migration progressive, sans intégration déjà réalisée.

## Écosystème Hesta

| Application | Rôle | URL publique |
| --- | --- | --- |
| Hesta Hub — ce projet | Portail central, communauté et support général | [hesta.dannytech.fr](https://hesta.dannytech.fr/) |
| Carte Hesta | Carte interactive, lieux, chronologie, planning et administration | [cartehesta.dannytech.fr](https://cartehesta.dannytech.fr/) |
| Système PA | Armures, règles et calculs | [pahesta.dannytech.fr](https://pahesta.dannytech.fr/) |
| Hesta Codex | Encyclopédie, lore, relations éditoriales et provenance | [codexhesta.dannytech.fr](https://codexhesta.dannytech.fr/) |
| Hesta Legends | Collection de cartes communautaire et aventures sur Discord | `/legends/` (candidat local) |
