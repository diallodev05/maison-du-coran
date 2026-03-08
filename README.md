# Maison du Coran Digital

A modern, minimalist Islamic learning platform — **same approach as [House of Quran](https://www.houseofquran.com/)**: 114 sourates, 30 Juz, De–À versets, récitation mot à mot, mémorisation Hifz. UI/UX améliorée, mobile-first et desktop.

## Données (House of Quran)

Données alignées sur [House of Quran](https://www.houseofquran.com/) (quranteacher1, qsys, about, qhelp).

| Fichier | Contenu |
|--------|---------|
| **`src/data/surahs.ts`** | 114 sourates : numéro, nom latin/arabe, versets, Juz |
| **`src/data/juz.ts`** | 30 Juz + labels arabe |
| **`src/data/reciters.ts`** | 18 récitateurs (HoQ « 15+ reciters ») + Hesham El-Gamal |
| **`src/data/translations.ts`** | Traductions (Arabic, English, French Hamidullah, German, Spanish, Turkish, etc.) |
| **`src/data/playOptions.ts`** | Modes lecture, répétitions, pause, niveaux pratique, alignement, polices |
| **`src/data/memorizationOptions.ts`** | Modes Hifz, répétitions, masquer texte après N×, pause |
| **`src/data/index.ts`** | Ré-export du module `data` |

Sélecteurs partagés : `SurahSelector`, `VerseRangePicker`, `JuzSelector`.

## Texte & audio (API)

- **Texte des versets** : [Quran.com API v4](https://api.quran.com/api/v4) (champs `text_uthmani`, traductions).
- **Audio** : CDN officiel [verses.quran.com](https://verses.quran.com/) (verset et mot à mot). Pas d’extraction d’URLs côté HoQ ; on utilise cette API.
- **Récitateurs** : IDs API (1 = Abdul Basit, 3 = Mishary, 5 = Saad Al-Ghamdi, 7 = Sudais, 8 = Shuraim) mappés dans `src/data/reciters.ts` via `apiRecitationId`.

## Polices arabes (comme House of Quran)

- **Options** : Me Quran, Me Quran Simplified, PDMS Saleem, Amiri, Par défaut (cf. `src/data/playOptions.ts` → `FONT_OPTIONS`).
- **Me Quran / PDMS Saleem** : placez les fichiers dans `public/fonts/` (voir `public/fonts/README.md`). Téléchargement Me Quran : [houseofquran.com/downloads](https://www.houseofquran.com/downloads/me_quranR3HOQ.ttf).
- **Repli** : Amiri, Noto Naskh Arabic, Scheherazade New (Google Fonts) si les polices HoQ ne sont pas présentes.

## Structure

- **Home** — Progrès, Continue, **Parcourir par Juz** (30 boutons), **Parcourir par Sourate** (aperçu 24 + lien 114), Programmes (mot à mot, Hifz), accès rapide
- **Lire** — Sourate issue de la navigation (état), mot à mot, traduction, mode nuit, pages
- **Écouter** — **Sourate** (114), **De / À versets**, récitateur, mot à mot, play, vitesse, répéter
- **Mémoriser** — **Sourate + De–À**, options (Réviser / Test, enchaîner versets, répétitions avant masquage), écoute → récitation → feedback
- **Progrès** — Juz, stats, activité hebdo

## Structure du projet

Application unique à la racine : `src/` (composants, écrans, hooks, données), `public/` (fonts, favicon). Pas de backend.

## Tech

- React 19 + TypeScript
- Vite 7
- React Router 7
- Tailwind CSS v4
- Framer Motion
- Lucide React (icons)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Use `/onboarding` for login intro (auth is mocked).

## Build

```bash
npm run build
npm run preview
```
