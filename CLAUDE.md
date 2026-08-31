# RetrouveMoi Bénin

Plateforme web citoyenne qui met en relation les personnes ayant perdu un document officiel (CIP, passeport, permis, carte grise) avec celles qui l'ont retrouvé.

## Domaines de sens

1. **Identité** — inscription, connexion, session sécurisée (auth)
2. **Déclaration** — formulaire perte/trouvvaille, CRUD, statuts
3. **Matching** — algorithme de correspondance automatique perdu ↔ trouvé
4. **Communication** — messagerie par déclaration
5. **Gouvernance** — mentions légales, modération, protection données (APDP Bénin)

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Prisma + PostgreSQL (SQLite en dev)
- Vitest (tests)

## RÈGLE NON-NÉGOCIABLE — Un fichier, une job

- Un fichier ne fait **qu'une seule chose**.
- **300 lignes max** par fichier. Cible : **150-200 lignes**.
- Si un fichier dépasse 250 lignes, le découper avant de continuer.
- Un composant React = un fichier. Une route API = un fichier. Un utilitaire = un fichier.

## Structure par domaine

```
src/
├── domain/           ← Logique métier (JAMAIS de dépendance vers infra/)
│   ├── identity/     ← Register, login, session
│   ├── declaration/  ← CRUD déclarations, statuts
│   ├── matching/     ← Algorithme de correspondance
│   ├── messaging/    ← Messagerie par déclaration
│   └── governance/   ← Modération, mentions légales
├── infra/            ← Techniques (prisma, cookies, email)
│   ├── db/           ← Prisma schema + client
│   ├── auth/         ← Cookie session manager
│   └── email/        ← Envoi d'emails (notifications)
├── app/              ← Pages Next.js + routes API (thin wrappers)
│   ├── (auth)/       ← Pages login/register
│   ├── declarer/     ← Page déclaration
│   ├── document/     ← Page détail + messagerie
│   ├── rechercher/   ← Page recherche
│   └── api/          ← Routes API (appellent domain/)
├── components/       ← Composants UI réutilisables
└── lib/              ← Utilitaires purs (pas de side-effect)
```

## Règles de dépendances

- `domain/` ne dépend **JAMAIS** de `infra/`, `app/`, ou `components/`
- `infra/` ne dépend **JAMAIS** de `domain/` ou `app/`
- `app/` appelle `domain/` et `infra/` — c'est le seul point d'entrée
- `components/` ne dépend que de `lib/` (props only, pas de fetch)
- `lib/` ne dépend de rien (fonctions pures)

## Commands

- `npm run dev` — lancer le serveur dev
- `npm run test` — lancer les tests
- `npm run lint` — vérifier le code
- `npx prisma migrate dev` — migrer la base

## Conventions

- Fonctions nommées, pas d'export anonymous
- Props typées avec interface TypeScript
- Pas de `any` — si incertain, utiliser `unknown`
- Imports : `@/` = racine `src/`
