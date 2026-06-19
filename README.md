# NutriAI 🥗

Application mobile de suivi nutritionnel avec IA (type FoodVisor) : reconnaissance
photo des repas, scan de code-barres, coach nutritionnel conversationnel et
recommandations personnalisées.

> **État : Phase 1 (Setup) terminée.** La coquille de l'app (navigation, écrans
> placeholder, calculs nutritionnels, schéma de base de données) est en place.
> Les fonctionnalités arrivent phase par phase (voir la feuille de route plus bas).

## 🧱 Stack technique

| Couche           | Technologie                                            |
| ---------------- | ------------------------------------------------------ |
| Mobile           | React Native + Expo (TypeScript), Expo Router          |
| Backend          | Supabase (Postgres + Auth + Storage + Edge Functions)  |
| IA vision + chat | API Claude (Anthropic) — via Edge Functions uniquement |
| Base produits    | Open Food Facts                                        |
| Cache / offline  | React Query + persistance AsyncStorage                 |
| State global     | Zustand                                                |

## ✅ Prérequis

- **Node.js 20+** ([nodejs.org](https://nodejs.org))
- **Git** ([git-scm.com](https://git-scm.com))
- Au choix pour visualiser l'app :
  - **Un téléphone** avec l'app **Expo Go** (le plus simple), ou
  - **un navigateur web** (preview rapide, sans appareil), ou
  - **Xcode** (simulateur iOS, Mac uniquement) / **Android Studio** (émulateur).

## 🚀 Démarrage rapide

### 1. Récupérer le code et installer

```bash
git clone https://github.com/gasparddeby0-prog/food.git
cd food
npm install
```

### 2. (Optionnel pour un premier aperçu) Configurer Supabase

L'app **démarre sans Supabase** : tu verras la navigation et les écrans. Mais pour
l'auth et les données, configure Supabase :

1. Crée un projet gratuit sur [supabase.com](https://supabase.com).
2. Dans **SQL Editor**, copie-colle le contenu de
   [`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql) et exécute-le
   (crée les tables + la sécurité RLS).
3. Dans **Settings → API**, copie l'**URL du projet** et la **clé `anon public`**.
4. Crée un fichier `.env` à la racine (copie de `.env.example`) :

   ```bash
   EXPO_PUBLIC_SUPABASE_URL=https://ton-projet.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=ta-cle-anon
   ```

   > 💡 **Alternative CLI** : si tu utilises la [Supabase CLI](https://supabase.com/docs/guides/cli),
   > tu peux faire `supabase init`, `supabase link --project-ref <ref>` puis
   > `supabase db push` pour appliquer la migration automatiquement.

### 3. Lancer l'app

```bash
npx expo start
```

Puis :

- **📱 Téléphone** : scanne le QR code avec l'appareil photo (iOS) ou l'app Expo Go (Android).
- **🌐 Navigateur** : appuie sur `w` (preview web rapide).
- **🍎 Simulateur iOS** : appuie sur `i` (Mac + Xcode requis).
- **🤖 Émulateur Android** : appuie sur `a` (Android Studio requis).

## 📜 Scripts npm

| Commande            | Description                                |
| ------------------- | ------------------------------------------ |
| `npm start`         | Démarre le serveur de dev Expo             |
| `npm run web`       | Lance directement dans le navigateur       |
| `npm test`          | Tests unitaires Jest (calculs TDEE/macros) |
| `npm run lint`      | Analyse ESLint                             |
| `npm run format`    | Formatage Prettier                         |
| `npm run typecheck` | Vérification TypeScript stricte            |

## 🗂️ Arborescence

```
app/            # Routes (Expo Router)
  (auth)/       # sign-in, sign-up, onboarding
  (tabs)/       # journal, scanner, stats, coach, profil
src/
  components/   # Composants réutilisables
  lib/          # supabase, nutrition (TDEE/macros), theme, env, queryClient
  stores/       # State Zustand
  types/        # Types partagés + schéma DB
supabase/
  migrations/   # SQL (schéma + RLS)
  functions/    # Edge Functions Deno (IA, code-barres)
```

## 🔒 Sécurité

La clé `ANTHROPIC_API_KEY` **n'est jamais** présente dans le bundle de l'app. Tous
les appels à l'API Claude passent par des **Supabase Edge Functions** qui détiennent
la clé côté serveur et vérifient le JWT de l'utilisateur. Seules des valeurs
publiques (URL Supabase + clé `anon`, protégée par RLS) vivent dans le client.

## 🗺️ Feuille de route

1. ✅ **Setup** — Expo, structure, Supabase, lint/format, tests
2. ⏳ Auth & onboarding (e-mail + Sign in with Apple, calcul des objectifs)
3. ⏳ Journal alimentaire (CRUD)
4. ⏳ Scan de code-barres (Open Food Facts)
5. ⏳ Reconnaissance photo IA (`analyze-meal-photo`)
6. ⏳ Stats & suivi de poids
7. ⏳ Coach IA conversationnel (`coach-chat`)
8. ⏳ Recommandations personnalisées (`generate-recommendations`)
9. ⏳ Notifications, offline, polish UI
10. ⏳ Build & déploiement iOS (EAS / TestFlight)
