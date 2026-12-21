# Pilote de journée

Appli web personnelle pour piloter mes journées de travail : capture rapide, Top 3, urgences, routines avec échéances, tâches en attente, créneau protégé, pause, bilan de fin de journée et vue de la semaine.

Elle s'installe comme une appli (ordinateur et téléphone), fonctionne hors ligne et se synchronise entre appareils grâce à Supabase.

## Mise en route (une seule fois)

### 1. Supabase

1. Ouvre ton projet Supabase (ou crées-en un).
2. **SQL Editor > New query** : colle le contenu de [`schema.sql`](schema.sql) puis **Run**.
3. **Authentication > Sign In / Providers > Email** : désactive **Confirm email** (sinon il faudra cliquer le lien reçu par mail avant la première connexion).
4. **Project Settings > API** (ou le bouton **Connect**) : copie l'**URL du projet** et la clé publique **anon** (ou **publishable**).

### 2. config.js

Sur GitHub, ouvre [`config.js`](config.js), clique sur le crayon et remplace :

```js
supabaseUrl: 'https://VOTRE-PROJET.supabase.co',
supabaseAnonKey: 'VOTRE_CLE_ANON'
```

par tes valeurs, puis **Commit changes**.

La clé anon est faite pour être publique : ce sont les règles de `schema.sql` qui empêchent quiconque d'autre de lire tes tâches. Ne mets jamais la clé `service_role` / `secret` dans ce fichier.

### 3. GitHub Pages

**Settings > Pages > Build and deployment** : Source **Deploy from a branch**, branche **main**, dossier **/ (root)**, **Save**.

Au bout d'une minute, l'appli est en ligne sur **https://nathanbbd.github.io/Task_check/**

GitHub Pages gratuit demande un dépôt **public**. Le code est visible, tes tâches non : elles sont dans ton Supabase, protégées par ton compte.

### 4. Compte et installation

1. Ouvre l'appli, touche **« Non connecté »** en haut à droite (ou **Réglages > Synchronisation**) et **Crée ton compte**.
2. Ensuite, dans Supabase, **Authentication > Sign In / Providers** : désactive **Allow new users to sign up**, pour que personne d'autre ne puisse créer de compte sur ton appli.
3. Installe-la :
   - **Ordinateur (Chrome / Edge)** : icône « Installer » dans la barre d'adresse.
   - **iPhone (Safari)** : Partager > **Sur l'écran d'accueil**.
   - **Android (Chrome)** : menu ⋮ > **Installer l'application**.
4. Sur chaque appareil, connecte-toi avec le même compte.

### Reprendre les tâches de la version Claude

Dans l'ancienne version : **Réglages > Copier l'export**. Dans la nouvelle : **Réglages > Importer**, colle, valide.

## Utilisation rapide

| Tu tapes | Résultat |
|---|---|
| `Rappeler le transporteur` | tâche du jour |
| `! Camion bloqué quai 4` | urgence |
| `Écarts inventaire @Transporteur` | en attente de réponse |
| `KPI avant 9h30` | échéance avec compte à rebours |
| `Revue OTIF 1h FR11` | durée et site |
| `Automatiser le Blocking file #fond` | sujet de fond |
| `= Débloqué une commande TMS` | déjà fait |
| `Revue OTIF // demander les chiffres à Karim` | tâche avec note |

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | toute l'appli |
| `config.js` | adresse et clé publique Supabase |
| `schema.sql` | table et règles de sécurité Supabase |
| `sw.js` | fonctionnement hors ligne |
| `manifest.webmanifest`, `icon-*.png` | installation comme appli |

Après une mise à jour de l'appli, si l'ancienne version reste affichée : recharge la page une fois (ou ferme et rouvre l'appli installée).
