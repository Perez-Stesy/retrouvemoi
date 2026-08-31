# RetrouveMoi Bénin 🇧🇯

Plateforme citoyenne pour retrouver des documents perdus (CNI, passeport, permis de
conduire, carte grise) au Bénin. Les personnes déclarent une perte ou une trouvaille,
l'application calcule les correspondances possibles, et les utilisateurs échangent via
une messagerie intégrée.

## Fonctionnalités incluses

- Inscription / connexion (téléphone + mot de passe, sessions par cookie sécurisé)
- Déclaration d'un document perdu ou trouvé
- Recherche avec filtres (type de document, ville, mot-clé) et debounce
- Algorithme de correspondance (même type + même ville, score renforcé si le nom ou
  le numéro de document se recoupent)
- Messagerie liée à chaque déclaration
- Statistiques en direct calculées depuis la base de données
- Design mobile-first, palette propre (indigo / terracotta / or / vert), sans lien
  visuel avec le site ivoirien d'origine

## Stack technique

- **Next.js 14** (App Router) — frontend + backend (API routes) dans un seul projet
- **Prisma** + **SQLite** en local (bascule facile vers PostgreSQL en production)
- **bcryptjs** pour le hachage des mots de passe
- Sessions par cookie httpOnly (pas de dépendance d'authentification tierce)

---

## 1. Installation en local

### Prérequis
- [Node.js](https://nodejs.org) version 18 ou plus
- npm (installé avec Node.js)

### Étapes

```bash
# 1. Se placer dans le dossier du projet
cd retrouvemoi-benin

# 2. Installer les dépendances
npm install

# 3. Copier le fichier d'environnement
cp .env.example .env
# Ouvrez .env et remplacez SESSION_SECRET par une chaîne aléatoire longue

# 4. Créer la base de données locale (SQLite) et générer le client Prisma
npx prisma migrate dev --name init

# 5. Lancer le serveur de développement
npm run dev
```

Le site est alors accessible sur **http://localhost:3000**.

Pour explorer/éditer les données visuellement : `npm run db:studio`.

---

## 2. Déploiement en production

### Option recommandée : Vercel + base de données Postgres managée

1. **Créez une base de données Postgres** gratuite ou payante chez un hébergeur
   comme Neon, Railway ou Supabase. Copiez l'URL de connexion fournie.
2. Dans `prisma/schema.prisma`, changez :
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Poussez le code sur GitHub.
4. Créez un compte sur [vercel.com](https://vercel.com), importez le dépôt.
5. Dans les paramètres du projet Vercel, ajoutez les variables d'environnement :
   - `DATABASE_URL` (URL Postgres de l'étape 1)
   - `SESSION_SECRET` (chaîne aléatoire longue)
6. Déployez. Vercel exécute automatiquement `npm run build`.
7. Après le premier déploiement, exécutez la migration sur la base de production :
   ```bash
   npx prisma migrate deploy
   ```
   (à lancer en local avec `DATABASE_URL` pointant vers la base de production, ou
   via une tâche de build Vercel).

### Alternative : hébergement à Cotonou / au Bénin

Si vous préférez un hébergement local, des fournisseurs béninois (ex. offres VPS
chez des hébergeurs régionaux) peuvent héberger une application Node.js. Le
principe reste le même : Node.js 18+, une base Postgres, et les mêmes variables
d'environnement.

---

## 3. Nom de domaine en .bj

- Le `.bj` est le domaine national du Bénin, sous l'autorité de l'**ARCEP Bénin**
  et exploité par le registre **NIC Bénin** (nic.bj).
- Il s'enregistre auprès de n'importe quel bureau d'enregistrement (registrar)
  accrédité proposant l'extension `.bj` (par ex. des registrars internationaux
  partenaires du registre béninois).
- **Un contact administratif basé au Bénin est obligatoire** pour ce type de
  domaine — prévoyez cette information avant de commander.
- Une pièce d'identité (CNI, passeport ou permis) est généralement demandée pour
  un titulaire particulier.
- Une fois le domaine obtenu, pointez ses enregistrements DNS vers Vercel (ou
  votre hébergeur) en suivant les instructions affichées dans le tableau de bord
  d'hébergement après l'ajout du domaine personnalisé.

---

## 4. Ce qu'il reste à décider avant le lancement public

Ce dépôt fournit une base technique complète et fonctionnelle. Avant une mise en
production réelle, prévoyez :

1. **Conformité aux données personnelles** : au Bénin, le traitement de données à
   caractère personnel (noms, téléphones, numéros de pièces d'identité) relève de
   l'**APDP** (Autorité de Protection des Données à caractère Personnel). Une
   déclaration ou une autorisation peut être requise selon la nature du service —
   à vérifier directement auprès de l'APDP avant le lancement.
2. **Mentions légales, CGU et politique de confidentialité** adaptées au droit
   béninois (à faire rédiger ou valider par un juriste local).
3. **Modération** : un moyen de signaler les fausses déclarations ou les abus.
4. **Vérification d'identité** avant restitution d'un document sensible (au
   minimum, recommander aux utilisateurs de vérifier une pièce d'identité en
   personne avant tout échange).
5. **Sauvegardes régulières** de la base de données en production.
6. **Nom de l'entité responsable** du service (association, entreprise ou porteur
   de projet individuel) pour les mentions légales et le contact administratif du
   domaine `.bj`.

## Structure du projet

```
retrouvemoi-benin/
├── app/
│   ├── page.js                  Accueil
│   ├── rechercher/page.js       Recherche + filtres
│   ├── declarer/page.js         Formulaire perte/trouvaille
│   ├── document/[id]/page.js    Détail + correspondances + messagerie
│   ├── messages/page.js         Mes déclarations
│   ├── connexion/page.js
│   ├── inscription/page.js
│   └── api/                     Routes backend (auth, déclarations, messages)
├── lib/
│   ├── prisma.js                Client base de données
│   ├── auth.js                  Sessions, hachage des mots de passe
│   └── matching.js              Algorithme de correspondance
├── prisma/schema.prisma         Modèle de données
└── .env.example
```
