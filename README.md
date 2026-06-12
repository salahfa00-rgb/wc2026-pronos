# ⚽ Pronos Coupe du Monde 2026

Application privée de pronostics pour la Coupe du Monde 2026, entre amis.
Next.js + Firebase (Auth + Firestore) + Vercel (hébergement).

La config Firebase est déjà intégrée dans le code (`lib/firebase.ts`).
L'administrateur (saisie des résultats officiels) est : **[email protected]**

---

## Déployer le site (obtenir le lien à partager)

### Avec Vercel (recommandé, 100% depuis le téléphone)

1. Va sur **vercel.com** et connecte-toi avec ton compte GitHub
2. Clique **"Add New..."** → **"Project"**
3. Sélectionne le repo **wc2026-pronos**
4. Laisse les paramètres par défaut (Vercel détecte Next.js automatiquement)
5. Clique **"Deploy"**
6. Après 1-2 minutes, tu obtiens un lien du type `https://wc2026-pronos.vercel.app`

**C'est ce lien que tu partages avec tes amis !**

Chaque fois que le code change sur GitHub (main), Vercel redéploie automatiquement.

---

## Déployer les règles de sécurité Firestore

Les règles sont dans `firestore.rules`. Pour les appliquer :

1. Va dans la **Console Firebase** → ton projet → **Firestore Database** → onglet **Règles**
2. Copie-colle le contenu de `firestore.rules`
3. Clique **Publier**

---

## Vérifier Authentication et Firestore

1. **Authentication** → Sign-in method → active **Email/Mot de passe**
2. **Firestore Database** → crée la base si pas encore fait (mode production)

---

## Administration (saisie des résultats)

Connecte-toi avec **[email protected]** sur le site déployé, puis va sur `/admin`
(un lien apparaît aussi sur la page `/profile`).

Pour changer l'email admin : modifie `ADMIN_EMAILS` dans
`app/profile/page.tsx`, `app/admin/page.tsx`, et la règle `results` dans `firestore.rules`.

---

## Mettre à jour le calendrier des matchs

Le fichier `lib/matches.ts` contient tous les matchs. Les phases finales
(32es, 16es, quarts, demies, finale) sont en placeholders "À déterminer" —
modifie ce fichier au fur et à mesure, push sur GitHub, Vercel redéploie automatiquement.

---

## Système de points

- 3 points : score exact
- 1 point : bon résultat (victoire/nul) mais score différent
- 0 point : pronostic incorrect

Logique dans `types/index.ts` (`calculatePoints`).

---

## Développement local

```bash
npm install
npm run dev
```
Ouvre http://localhost:3000
