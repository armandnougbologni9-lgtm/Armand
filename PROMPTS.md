# Prompts pour personnaliser ton portfolio avec une IA

Ces prompts sont à copier-coller dans un assistant IA qui a accès au dossier du projet
(par exemple **Claude Code** dans VS Code, ou dans un terminal ouvert dans le dossier `Portfolio-modele`).

**Avant de commencer**
1. Décompresse le ZIP et ouvre le dossier `Portfolio-modele` dans VS Code.
2. Ouvre l'assistant IA dans ce dossier.
3. Remplace tout ce qui est entre `[crochets]` par tes informations, puis envoie le prompt.
4. Envoie les prompts **un par un**, dans l'ordre. Attends la fin de chacun avant le suivant.

---

## Prompt 1 — Installer et lancer le site

```
Lis le fichier README.md de ce projet. Installe les dépendances (npm install) puis lance le site
en local (npm run dev). Donne-moi l'adresse pour l'ouvrir dans mon navigateur.
Ne modifie aucun fichier pour l'instant.
```

---

## Prompt 2 — Mes informations (nom, prénom, contacts)

```
Personnalise le site avec mes informations. Tout se trouve dans le bloc « À MODIFIER »
en haut du fichier src/lib/site.ts : ne modifie que ce fichier.

- Prénom : [ton prénom]
- Nom : [ton nom]
- Email : [ton email]
- Téléphone (tel qu'affiché) : [ex. +229 01 23 45 67 89]
- Numéro WhatsApp : [ex. +229 01 23 45 67 89] (convertis-le au format international sans « + » ni espaces)
- Ville et pays : [ex. Cotonou, Bénin]
- Facebook : [lien complet, ou « aucun »]
- Instagram : [lien complet, ou « aucun »]
- LinkedIn : [lien complet, ou « aucun »]

Pour un réseau marqué « aucun », garde le lien par défaut et préviens-moi.
Ensuite vérifie que le site compile et montre-moi ce qui a changé.
```

---

## Prompt 3 — Ma photo

> **Avant ce prompt** : prépare une photo de toi en **PNG détouré (fond transparent)**, cadrée en buste
> (de la tête à la poitrine), d'au moins 1000 px de large. Pour détourer gratuitement : https://www.remove.bg
> Copie ensuite le fichier dans le dossier `public/images/` du projet et renomme-le `ma-photo.png`.

```
J'ai mis ma photo dans public/images/ma-photo.png (PNG détouré, fond transparent).
Utilise-la comme photo du site : change la constante PHOTO dans src/lib/site.ts.
Vérifie que le fichier existe bien, que la photo s'affiche dans le hero de l'accueil
(ordinateur et mobile) et sur la page À propos, puis supprime l'ancienne image
portrait-placeholder.svg si elle n'est plus utilisée nulle part.
```

---

## Prompt 4 — Mon logo et mes chiffres

```
Dans src/lib/site.ts :
- Logo texte : je veux « [ex. Paul] » + « [ex. dev] » (modifie brand).
- Chiffres affichés : [nombre] projets réalisés, [nombre] années d'expérience, [nombre] clients (modifie stats).
- Mon métier affiché : [ex. Créateur de sites internet] (modifie role).
- Profil freelance (ComeUp, Malt, Fiverr…) : [lien complet, ou « aucun » pour le masquer] (modifie marketplace).
Ne touche pas au reste.
```

---

## Prompt 5 — Mon histoire (page À propos)

```
Réécris le texte de ma page À propos (le tableau « about » dans src/lib/site.ts)
en 3 paragraphes courts, à la première personne, ton chaleureux et professionnel.
Voici mes informations :
- Mon parcours : [ex. 3 ans de création de sites web, formé à ...]
- Ce que je fais : [ex. sites vitrines et boutiques en ligne pour les PME]
- Mes clients : [ex. commerçants, associations, restaurants]
- Ce qui me différencie : [ex. suivi personnalisé, réponse en 24 h]
Montre-moi le texte avant de l'enregistrer.
```

---

## Prompt 6 — Mes services

```
Dans src/lib/data.ts, adapte la liste « services » à ce que je propose vraiment.
Mes services : [liste tes services, ex. site vitrine, boutique en ligne, maintenance]
Retire ceux que je ne propose pas. Garde exactement le même format et les mêmes
catégories existantes. Vérifie que la page Services s'affiche correctement ensuite.
```

---

## Prompt 7 — Mes vrais projets (portfolio)

```
Dans src/lib/data.ts, remplace les projets « concept » de la liste « projects » par mes vrais projets :

1. Nom : [nom du projet] — Client : [type de client] — Catégorie : [site vitrine / e-commerce /
   application web / landing page / LMS / formation / maintenance / design] — Description : [1 à 2 phrases]
   — Technologies : [ex. WordPress, Next.js] — Lien : [adresse du site, ou « aucun »]
   — Capture d'écran : [ex. public/projects/mon-projet.png, ou « aucune »]
2. [même chose pour le projet suivant]

S'il me reste moins de 3 vrais projets, garde quelques projets concept pour compléter et dis-le-moi.
```

---

## Prompt 8 — Témoignages clients (facultatif)

```
Ajoute ces témoignages de vrais clients dans la liste « testimonials » de src/lib/data.ts :

1. Nom : [nom du client] — Rôle : [ex. Gérante, Boutique X] — Avis : « [son avis] » — Note : [1 à 5]
2. [...]

Vérifie ensuite que la section témoignages apparaît sur l'accueil.
```

---

## Prompt 9 — Statistiques de visite Google Analytics (facultatif)

> Crée d'abord ta propriété sur https://analytics.google.com et copie ton ID de mesure (`G-XXXXXXXXXX`).

```
Mon ID de mesure Google Analytics est [G-XXXXXXXXXX].
Crée le fichier .env.local à la racine du projet avec NEXT_PUBLIC_GA_ID=[G-XXXXXXXXXX],
puis redémarre le serveur de développement. Ne modifie aucun autre fichier.
```

---

## Prompt 10 — Vérification finale avant la mise en ligne

```
Fais une vérification complète du site avant la mise en ligne :
1. Cherche dans tout le projet les textes provisoires restants (« Prénom », « NOM »,
   « votre-email@exemple.com », « +229 00 00 00 00 00 », « exemple.com ») et liste-les-moi.
2. Lance npm run build et corrige les erreurs éventuelles.
3. Résume-moi ce qui est prêt et ce qu'il me reste à faire.
```

---

## Prompt 11 — Mettre le site en ligne

```
Aide-moi à mettre mon site en ligne avec GitHub et Vercel, en suivant la section 6 du README.md.
Explique-moi chaque étape une par une et attends que je confirme avant de passer à la suivante.
Mon nom d'utilisateur GitHub est [ton-utilisateur].
```
