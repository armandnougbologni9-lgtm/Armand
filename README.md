# Portfolio — Créateur de sites internet

Modèle de site portfolio prêt à l'emploi (Next.js 16 + Tailwind CSS 4), en verdigris profond, champagne minéral et ivoire.
Pages incluses : **Accueil, Services, Portfolio, À propos, Contact**, mentions légales et confidentialité,
avec bandeau cookies et mesure d'audience Google Analytics (facultative).

> 💡 **Tu utilises une IA (Claude Code…) ?** Le fichier **`PROMPTS.md`** contient des prompts prêts à copier-coller
> pour tout personnaliser : nom, prénom, photo, contacts, services, projets, mise en ligne.

---

## 1. Installer (une seule fois)

1. Installe **Node.js** (version LTS) : https://nodejs.org
2. Décompresse le dossier du projet où tu veux.
3. Ouvre un terminal **dans ce dossier** et tape :

```bash
npm install
```

## 2. Lancer le site sur ton ordinateur

```bash
npm run dev
```

Puis ouvre **http://localhost:3000** dans ton navigateur.
Chaque modification enregistrée s'affiche aussitôt. Pour arrêter : `Ctrl + C` dans le terminal.

## 3. Mettre TES informations (5 minutes)

Ouvre le fichier **`src/lib/site.ts`** et remplis le bloc tout en haut :

```ts
const PRENOM = "Prénom";
const NOM = "NOM";
const EMAIL = "votre-email@exemple.com";
const TELEPHONE = "+229 00 00 00 00 00";
const WHATSAPP = "2290000000000";   // sans « + » ni espaces
const VILLE = "Cotonou, Bénin";
const RESEAUX = { facebook: "…", instagram: "…", linkedin: "…" };
const PHOTO = "/images/portrait-placeholder.svg";
```

Ton prénom et ton nom s'affichent automatiquement partout : logo (« Prénom **dev** »), titres,
page À propos, mentions légales, pied de page…

### Ta photo

1. Prépare un **PNG détouré (fond transparent)**, cadré en buste, d'environ 1200 × 1300 px.
   (Outil gratuit pour détourer : https://www.remove.bg)
2. Mets-le dans le dossier `public/images/`, par exemple `public/images/ma-photo.png`.
3. Dans `src/lib/site.ts`, remplace la ligne par : `const PHOTO = "/images/ma-photo.png";`

### Facultatif, dans le même fichier

| Réglage | À quoi ça sert |
|---|---|
| `brand` | Le logo texte. Par défaut « Prénom » + « dev ». |
| `stats` | Les chiffres affichés (projets, années d'expérience, clients). |
| `about` | Ton histoire, sur la page À propos. |
| `url` | L'adresse de ton site une fois en ligne. |
| `marketplace` | Lien vers ton profil ComeUp / Malt / Fiverr (vide = masqué). |

## 4. Contenu des pages (facultatif)

Le fichier **`src/lib/data.ts`** contient :

- les **services** proposés ;
- les **projets** du portfolio (projets *concept* en attendant tes vraies réalisations) ;
- les **témoignages** clients : la section reste masquée tant que la liste est vide ;
- la **FAQ** et les **technologies** affichées.

## 5. Statistiques de visite — Google Analytics (facultatif)

Le bandeau cookies est déjà en place. Google Analytics ne se charge que si le visiteur clique sur « Accepter ».

1. Crée une propriété sur https://analytics.google.com (plateforme **Web**) et copie ton **ID de mesure** (`G-XXXXXXXXXX`).
2. Crée un fichier **`.env.local`** à la racine du projet contenant :
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
3. Redémarre `npm run dev`.

Sans cet identifiant, le site fonctionne normalement, sans aucune mesure d'audience.

## 6. Mettre le site en ligne (gratuit avec Vercel)

1. Envoie le projet sur **GitHub** :
   ```bash
   git init
   git add .
   git commit -m "Mon portfolio"
   git branch -M main
   git remote add origin https://github.com/TON-UTILISATEUR/TON-DEPOT.git
   git push -u origin main
   ```
2. Va sur https://vercel.com, connecte-toi avec GitHub, clique sur **Add New → Project** et choisis ton dépôt.
3. Si tu utilises Google Analytics, ajoute la variable `NEXT_PUBLIC_GA_ID` dans **Settings → Environment Variables**.
4. Clique sur **Deploy**. Ton site est en ligne en 1 à 2 minutes.

## Commandes utiles

```bash
npm run dev     # site en local avec rechargement automatique
npm run build   # vérifie que tout compile (à faire avant de mettre en ligne)
npm start       # lance la version de production après un build
```
