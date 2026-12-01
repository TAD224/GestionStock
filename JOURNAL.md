# Journal de développement — Gestion_stock

## Semaine 1

### Ce que chaque membre a fait

**Abdoulaye Diallo**
- Installation de Node.js, Git et Expo Go.
- Création du projet Expo, de l'arborescence `src/` et copie du code fourni par le sujet.
- Création du dépôt Git local, puis du dépôt GitHub public (https://github.com/TAD224/GestionStock), premiers commits et premier envoi (`git push`).

**Fatoumata Koumba Diallo**
- À compléter par Fatoumata : ce qu'elle a fait, essayé ou installé cette semaine.

### Erreurs rencontrées

1. **Pas de `App.js` à la racine du projet**
   - Constat : le projet créé avec `npx create-expo-app@latest` n'avait que `app.json` et un dossier `app/`.
   - Cause : le modèle par défaut utilise `expo-router`, qui n'a pas de `App.js`.
   - Résolution : projet recréé avec `npx create-expo-app@latest gestion-stock --template blank`,
     puis dossier `src/` remis en place.

2. **Erreur au commit**
   - Message exact : `error: pathspec 'Projet Expo vide, App.js affichant HomeScreen' did not match any file(s) known to git`
   - Cause : l'option `-m` était oubliée dans `git commit`.
   - Résolution : `git commit -m "..."`.

3. **Identité Git inconnue**
   - Message exact : `Author identity unknown *** Please tell me who you are.`
   - Cause : `user.name` et `user.email` n'étaient pas configurés.
   - Résolution : `git config user.name "..."` et `git config user.email "..."`.

4. **Aucun commit dans la branche**
   - Message exact : `fatal: your current branch 'master' does not have any commits yet`
   - Cause : les commits précédents avaient échoué à cause de l'erreur 3.
   - Résolution : `git reset`, `git add src`, premier commit « Code de départ fourni », puis `git add .` et deuxième commit.

### Ce qui reste incompris
- À compléter par le groupe.

### Question pour l'enseignant
- À compléter par le groupe.
