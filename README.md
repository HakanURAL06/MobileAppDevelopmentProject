# Street Animal Tracker 🐾

**Cross-Platform Mobile Application for Community-Based Stray Animal Care, Health Tracking, and Sustainable Human-Animal Bonding**

![Platform](https://img.shields.io/badge/Platform-iOS%20%7C%20Android%20%7C%20Web-blue?style=flat-square)
![Framework](https://img.shields.io/badge/Framework-React%20Native%200.88-61DAFB?style=flat-square&logo=react)
![SDK](https://img.shields.io/badge/Expo%20SDK-58-000020?style=flat-square&logo=expo)
![State](https://img.shields.io/badge/State-Zustand%205-764ABC?style=flat-square)
![Storage](https://img.shields.io/badge/Storage-AsyncStorage-orange?style=flat-square)
![Maps](https://img.shields.io/badge/Maps-Apple%20%7C%20Google%20%7C%20Leaflet%20OSM-10B981?style=flat-square)
![Cloud](https://img.shields.io/badge/Deployment-EAS%20Update%20%26%20Hosting-4630EB?style=flat-square)
![Tests](https://img.shields.io/badge/Unit%20Tests-5%2F5%20Passing-10B981?style=flat-square)
![Live](https://img.shields.io/badge/Live%20Web-street--animal--tracker.expo.app-success?style=flat-square)

> 🌐 **Live Web Demo (24/7 — No Installation Required):** [https://street-animal-tracker.expo.app](https://street-animal-tracker.expo.app)  
> 📱 **Expo Cloud Project Dashboard (Expo Go SDK 58):** [https://expo.dev/accounts/hakanural06/projects/street-animal-tracker](https://expo.dev/accounts/hakanural06/projects/street-animal-tracker)

---

### Academic Submission Metadata

| Field | Details |
| :--- | :--- |
| **Institution** | Istanbul University • Faculty of Economics — Department of Management Information Systems (MIS) |
| **Course Code & Title** | `YBSB3015` — Mobile Application Development |
| **Instructor** | Assoc. Prof. Dr. Zeki Özen |
| **Student Name** | Hakan Ural |
| **Student ID** | `0515240030` |
| **Submission Date** | December 2026 • Istanbul, Türkiye |
| **Live Web Demo (24/7)** | [https://street-animal-tracker.expo.app](https://street-animal-tracker.expo.app) |
| **Expo Project Dashboard** | [https://expo.dev/accounts/hakanural06/projects/street-animal-tracker](https://expo.dev/accounts/hakanural06/projects/street-animal-tracker) |

---

## 1. Project Overview & Short Description

### 1.1 Short Description & Core Purpose
**Street Animal Tracker** (*Sokak Dostları Takip & Bakım Platformu*) is an **offline-first, cross-platform mobile application** engineered for **iOS, Android, and Web**. Its primary purpose is to organize the daily care of street cats and dogs and help volunteers build sustainable, long-term bonds with them.

In busy urban neighborhoods and university campuses, individual volunteers often care for stray animals without coordination—leading to repeated feeding on the same day, missed meals on other days, forgotten vaccination boosters, or losing track of where an animal usually stays. By enabling users to log feeding and water routines, track completed and scheduled vaccinations, capture GPS coordinates, and maintain health notes, the application transforms individual acts of kindness into reliable **community memory**. With an interactive neighborhood map (both native Apple/Google Maps and keyless Leaflet OpenStreetMap on web, plus tap-to-expand full-screen exploration) and a gamified 5-level bonding system, Street Animal Tracker motivates consistent care and lasting human-animal connection.

### 1.2 Target User Groups
- **Campus Volunteers & Student Clubs:** University student animal welfare clubs and volunteers caring for campus animals (such as Istanbul University Beyazıt Campus).
- **Neighborhood Caregivers:** Local residents who regularly feed and look after street cats and dogs in their district.
- **Community Health Trackers:** Volunteers who maintain structured vaccination, medical, and geographic movement histories for stray animals.

> [!NOTE]
> **Academic Scope & Simulation Notice:** This application was developed strictly for academic evaluation in the `YBSB3015` Mobile Application Development course. All veterinary clinic names, practitioner titles, and emergency phone numbers (formatted as `0 (000) 000 00 0X` / `0 (000) 000 00 00`) are simulated mock data. Call buttons include built-in software safety guards that display an academic simulation notice instead of placing real phone calls.

---

## 2. Deliverables & Guidelines Comparison

### 2.1 Project Deliverables Summary

| Deliverable Item | Project Details |
| :--- | :--- |
| **Project Name** | Street Animal Tracker |
| **Git Branches Used** | `main` and `feature/care-analytics-and-unit-tests` (merged via commit `89ccee4`) |
| **Git Commit History** | **60 Conventional Commits** across a 10-week development cycle (Oct 5 – Dec 10, 2026) |
| **Live Runnable App (24/7 Web)** | [https://street-animal-tracker.expo.app](https://street-animal-tracker.expo.app) *(No installation or login required; full OpenStreetMap support)* |
| **Mobile Cloud Build (Expo)** | [EAS Dashboard](https://expo.dev/accounts/hakanural06/projects/street-animal-tracker) (`projectId: e35c83c7-2cc0-4642-b51f-9d44514b59be`, Branch: `production`) |
| **Codebase Volume** | **18,422 lines** of JavaScript/HTML across **12 screens**, **9 reusable components**, state store, utilities, and unit tests |

### 2.2 Course Guidelines vs. Project Implementation

| Evaluation Area | Course Minimum Requirement | Street Animal Tracker (Delivered) | Added Value |
| :--- | :--- | :--- | :--- |
| **UI Screens** | At least 3 meaningful UI screens | **12 complete, functional screens** *(including tap-to-expand Full-Screen Map)* | +9 extra screens (4x minimum) |
| **Navigation** | Basic screen-to-screen transitions | Hybrid **React Navigation v7** (Native Stack + 5-Tab Bottom Bar + Global Back Button) | Multi-level & full-screen routing |
| **User Inputs** | At least 1 user input (form/button) | Multiple intake/edit forms, Quick Save drafts, search bars, 5 filter chips, GPS & camera inputs | Complete real-world field workflows |
| **State Management** | Basic state management | Centralized **Zustand v5** reactive store with 30+ typed actions | Zero prop-drilling, fast selectors |
| **Data Persistence / DB** | Local storage or DB | Offline-first **AsyncStorage (v2.2.0)** + Zustand `persist` (`street-animal-local-db-v4`) | Full offline survival & Seed v4 |
| **Git Version Control** | Timeline of meaningful commits | **60 structured Conventional Commits** over 10 weeks + feature branch merge | Transparent development history |
| **Runnable Demo** | APK / TestFlight / Expo / Live demo | **24/7 Live Web Demo (EAS Hosting)** + Expo Go (SDK 58) + EAS Update OTA | Zero-friction instant testing |
| **Automated Tests** | Optional bonus (unit/widget tests) | **5/5 passing automated unit tests** via Node.js Test Runner (`node --test`) | 100% pass rate on core logic |
| **Platform Hardware** | Optional bonus (camera, GPS, offline) | Live GPS (`expo-location`), Camera/Gallery (`expo-image-picker`), Native & Web Maps, Offline Mode | 4 native device APIs integrated |
| **Localization & Theme** | Optional bonus (i18n, accessibility) | Full **TR/EN** bilingual UI + **Dynamic Content Translator** + Adaptive Light/Dark Themes | Complete bilingual & contrast UX |

---

## 3. Tech Stack & System Architecture

### 3.1 Technology Stack (Verified from `package.json`)

| Layer | Technology / Library | Version | Architectural Role & Reason for Selection |
| :--- | :--- | :--- | :--- |
| **Core Framework** | React Native & React | `0.88.1` / `19.3.0` | Builds native iOS, Android, and Web interfaces from a single codebase. |
| **Platform SDK** | Expo SDK | `^58.0.0` | Provides standardized abstractions for camera, GPS, fonts, and asset bundling. |
| **Web Runtime** | React Native Web | `^0.21.4` | Enables instant browser-based evaluation without app store installation. |
| **Navigation** | React Navigation (Native, Stack, Tabs) | `^7.0.0` | Manages smooth native transitions, full-screen routes, and a persistent 5-tab bar. |
| **State Management** | Zustand | `^5.0.3` | Lightweight, high-performance global store with built-in persistence and minimal boilerplate. |
| **Offline Storage** | `@react-native-async-storage/async-storage` | `2.2.0` | Stores animal profiles, care logs, vaccines, clinics, and settings locally for offline access. |
| **Native Maps** | `react-native-maps` | `1.29.11` | Uses native Apple MapKit on iOS and Google Maps on Android without hard-coded API key locks. |
| **Web Interactive Maps** | `leaflet` + OpenStreetMap | `^1.9.4` | Renders real interactive Istanbul street maps on web browsers with zero API keys and CSS dark-mode support. |
| **Device Sensors** | `expo-location` & `expo-image-picker` | `~58.0.22` / `~58.0.10` | Captures live GPS coordinates and allows multi-photo uploads from camera or gallery. |
| **UI & Safe Areas** | `react-native-safe-area-context` & `@expo/vector-icons` | `~5.11.1` / `^15.0.2` | Adapts layouts to device notches, dynamic islands, and mobile browser bars. |
| **Testing & Cloud** | Node.js Test Runner, EAS Update & EAS Hosting | Node 18+ / SDK 58 | Runs dependency-free unit tests, pushes OTA mobile updates, and hosts the 24/7 web demo. |

### 3.2 Layered Modular Architecture
To uphold **Separation of Concerns**, the codebase is structured into 7 clean layers:

1. **Presentation Layer (`src/screens/`):** 12 user-facing screens handling dashboards, registries, details, forms, maps (inline & full-screen), and analytics.
2. **Modular Component Layer (`src/components/`):** 9 reusable UI components (`AddAnimalActionMenu`, `ViewRecordsActionMenu`, `CareSummaryCard`, `CatMap.native.js`, `CatMap.web.js`, `ImageViewerModal`, `ProjectDisclaimerModal`, `ThemeLanguageBar`, `ToastBanner`) eliminating code duplication.
3. **Theme & Localization Layer (`src/theme/`, `src/i18n/`, `src/utils/dynamicTranslator.js`):** Centralized Light/Dark tokens (`colors.js`, `useAppTheme.js`) and hybrid static + dynamic TR/EN translation.
4. **Global State Layer (`src/store/catStore.js`):** Centralized Zustand v5 store exposing 30+ CRUD and domain actions.
5. **Pure Analytics Engine (`src/utils/careAnalytics.js`):** Pure, side-effect-free statistical aggregation and 5-level bonding formulas.
6. **Local Persistence Layer:** Offline disk serialization via `AsyncStorage` (mobile) and `localStorage` (web) under key `street-animal-local-db-v4`.
7. **Seed Data & Verification Layer (`src/data/seedData.js`, `tests/careAnalytics.test.js`):** Pre-hydrated Istanbul community profiles (`SEED_VERSION = 'v4'`) and automated unit tests.

#### Architectural Decision: Why Zustand?
Using local `useState` across 12 screens would introduce heavy prop-drilling when synchronizing animal lists, vaccinations, theme switches, and language preferences. Conversely, Redux Toolkit would add unnecessary boilerplate for an offline-first mobile app. **Zustand** delivers selective hook subscriptions (re-rendering only components that consume changed slices) alongside native `persist` middleware directly bridged to `AsyncStorage`.

### 3.3 Directory Structure

```text
MobileAppDevelopmentProject/
├── App.js                                # Root Stack + 5-Tab Navigator, Global Back Button, Modals
├── index.js                              # Application entry point (registerRootComponent)
├── app.json                              # Expo SDK 58 & EAS project configuration
├── eas.json                              # EAS Update & cloud deployment channels
├── package.json                          # Dependencies & npm scripts (incl. leaflet ^1.9.4)
├── README.md                             # Comprehensive technical & academic documentation
├── public/
│   └── index.html                        # Custom Web HTML shell (viewport-fit=cover, 100svh/100dvh)
├── docs/
│   └── screenshots/                      # 12 application UI screenshots embedded in README
│       ├── 01-home-dashboard.jpg
│       ├── 02-cat-list.jpg
│       ├── 03-dog-list.jpg
│       ├── 04-vet-list.jpg
│       ├── 05-interactive-map.jpg
│       ├── 06-cat-detail.jpg
│       ├── 07-dog-detail.jpg
│       ├── 08-vet-detail.jpg
│       ├── 09-add-cat.jpg
│       ├── 10-add-dog.jpg
│       ├── 11-paw-passport-analytics.jpg
│       └── 12-dark-mode-english.jpg
├── assets/
│   └── animals/                          # Local high-resolution community animal photos (JPEG/ASCII)
│       ├── habes1.jpg, habes2.jpg
│       ├── tipsiz1.jpg, tipsiz2.jpg
│       ├── avci1.jpg, avci2.jpg
│       ├── puskul1.jpg, puskul2.jpg
│       ├── prenses1.jpg
│       └── pancarlar1.jpg
├── src/
│   ├── components/
│   │   ├── AddAnimalActionMenu.js        # Expandable animal registration menu
│   │   ├── ViewRecordsActionMenu.js      # Expandable registered animals & clinics menu
│   │   ├── CareSummaryCard.js            # Home screen Paw Passport preview card
│   │   ├── CatMap.native.js              # Native iOS/Android MapView (pannable inline + full-screen)
│   │   ├── CatMap.web.js                 # Web Leaflet + OpenStreetMap interactive map (Light/Dark)
│   │   ├── ImageViewerModal.js           # Full-screen Lightbox multi-photo viewer
│   │   ├── ProjectDisclaimerModal.js     # Academic project notice & simulation disclaimer modal
│   │   ├── ThemeLanguageBar.js           # Reusable theme & language bar
│   │   └── ToastBanner.js                # Global toast feedback banner
│   ├── data/
│   │   └── seedData.js                   # Seed v4: 6 Istanbul street animals & 3 simulated clinics
│   ├── i18n/
│   │   └── translations.js               # Static TR / EN localization dictionary
│   ├── screens/
│   │   ├── HomeScreen.js                 # Executive minimalist dashboard
│   │   ├── CatListScreen.js              # Cats registry with search & 5 grouping filters
│   │   ├── DogListScreen.js              # Dogs registry with search & grouping filters
│   │   ├── VetListScreen.js              # Regional clinics directory + clinic intake modal
│   │   ├── CatMapScreen.js               # Interactive map screen & neighborhood groups
│   │   ├── FullScreenMapScreen.js        # Tap-to-expand full-screen map with back/filter/recenter controls
│   │   ├── CatDetailScreen.js            # Cat profile, bond progress, album, interactions & vaccines
│   │   ├── DogDetailScreen.js            # Dog profile, canine care actions, album & vaccines
│   │   ├── VetDetailScreen.js            # Clinic details, services, assigned animals & safe call guards
│   │   ├── AddCatScreen.js               # Cat registration form + Quick Save draft mode
│   │   ├── AddDogScreen.js               # Dog registration form + Quick Save draft mode
│   │   └── AnalyticsScreen.js            # Paw Passport & Care Analytics dashboard
│   ├── store/
│   │   └── catStore.js                   # Zustand v5 persist + AsyncStorage store (SEED_VERSION = 'v4')
│   ├── theme/
│   │   ├── colors.js                     # Light & Dark color palette tokens
│   │   └── useAppTheme.js                # Theme & language hook
│   └── utils/
│       ├── careAnalytics.js              # Pure statistics & 5-level bonding engine
│       ├── dynamicTranslator.js          # Runtime TR/EN dynamic content translator
│       └── imageHelper.js                # Cross-platform image URI / require() resolver
└── tests/
    └── careAnalytics.test.js             # 5 automated Node.js unit tests
```

---

## 4. Setup & Run Instructions

### Option A: Instant Live Web Demo (No Installation Required — Recommended)
Evaluators can test the complete application immediately on any smartphone (**iOS Safari**, **Android Chrome**) or desktop browser without installing tools or creating an account:
1. Open **[https://street-animal-tracker.expo.app](https://street-animal-tracker.expo.app)** in any browser.
2. On first launch, 6 real Istanbul street animals (with bundled local photos) and 3 simulated regional veterinary clinics load automatically—along with the real interactive **OpenStreetMap** neighborhood map.
3. All new records, feedings, vaccines, theme switches, and language preferences persist automatically in local storage.

### Option B: Mobile Cloud Testing via Expo Go (SDK 58)
1. Install **Expo Go** from the App Store (iOS) or Google Play Store (Android).
2. Visit **[https://expo.dev/accounts/hakanural06/projects/street-animal-tracker](https://expo.dev/accounts/hakanural06/projects/street-animal-tracker)** and scan the latest `production` branch QR code.
   - **EAS Project ID:** `e35c83c7-2cc0-4642-b51f-9d44514b59be`
   - **Channel / Branch:** `production` (Over-The-Air via EAS Update)

### Option C: Local Development Setup (Terminal)

```bash
# 1. Clone the official GitHub repository
git clone https://github.com/HakanURAL06/MobileAppDevelopmentProject.git
cd MobileAppDevelopmentProject

# 2. Install project dependencies
npm install --legacy-peer-deps

# 3. Run the automated unit test suite (optional)
npm test

# 4. Start the Expo development server
npx expo start
# Press 'i' for iOS Simulator, 'a' for Android Emulator, 'w' for Web Browser,
# or scan the terminal QR code using Expo Go (SDK 58).
```

---

## 5. Key Features & Functional Capabilities

1. **Minimalist Executive Home Screen:** Clean dashboard featuring live animal/clinic counters, two expandable action menus (*Add Furry Friend* & *Registered Animals & Clinics*), and a live *Paw Passport* summary card.
2. **Dual-Tier Registration & Quick Save Drafts:** Volunteers can register complete profiles (name, breed, multi-photo album, GPS coordinates, notes) or use one-tap **Quick Save** during urgent street encounters to save an *Unnamed (Draft)* entry and complete it later under the *Drafts* filter tab.
3. **Cross-Platform Interactive Geospatial Mapping & Full-Screen Expansion:** Platform-isolated mapping renders native **Apple Maps (iOS)** and **Google Maps (Android)** via `CatMap.native.js`, and a real interactive **Leaflet + OpenStreetMap** street map (zero API keys, CSS Dark Mode filter, custom `🐱`/`🐶`/`🩺` pins, click-to-profile popups, angular jitter for co-located siblings, and `ResizeObserver` sizing) via `CatMap.web.js`. Both inline maps stay fully pannable/zoomable and expand into a dedicated **Full-Screen Map Screen** (`FullScreenMapScreen.js`) with floating back/shrink buttons, species filter chips, and one-tap marker recentering.
4. **Gamified 5-Level Bonding System:** Every positive care action (feeding, water, petting, playing, walking, training) adds `+10%` progress (capped at `100%`) across 5 progressive loyalty levels computed via `Math.min(Math.floor(count / 2) + 1, 5)`.
5. **Preventive Vaccination & Booster Scheduler:** Tracks completed vaccinations (Rabies, Core/DHPPi, Parasite Control) with dates and clinics, schedules upcoming boosters, and converts planned vaccines into completed records in one tap.
6. **Paw Passport & Care Analytics Dashboard:** Summarizes total care interactions, completed/scheduled vaccines, the most cared-for animal (clickable to profile), interaction breakdowns, and neighborhood/breed statistics.
7. **Pre-Hydrated Istanbul Community Profiles (Seed v4):** Pre-loads 6 authentic Istanbul stray animals with bundled local photos:
   - **Habeş** *(Cat — Calico, Forum Istanbul)*
   - **Tipsiz** *(Cat — Calico, Forum Istanbul)*
   - **Avcı** *(Cat — Tabby, Kocatepe Metro Station)*
   - **Püskül** *(Cat — Calico, Istanbul University Beyazıt Campus)*
   - **Prenses** *(Cat — Grey Tabby, Istanbul University Beyazıt Campus)*
   - **Pancarlar** *(Dog Duo — Street Dog, Forum Istanbul)*
8. **Regional Veterinary Directory:** Includes 3 simulated regional clinics (Forum Istanbul, Kocatepe Metro, Beyazıt Campus) with working hours, services, assigned animals, map pins, and call-safety guards.
9. **Dynamic Bilingual Localization (TR / EN):** Combines static UI translations (`translations.js`) with `dynamicTranslator.js`, translating stored breeds, vaccine names, and care notes at runtime while preserving animal proper names.
10. **Adaptive Dark/Light Themes & Lightbox Gallery:** Supports instant theme switching (including Dark Mode map styling), safe-area compliance across mobile notches and browser bars, full-screen multi-photo Lightbox inspection, and toast feedback notifications.

---

## 6. Data Management, Persistence & Stability

### 6.1 Offline-First Persistence Strategy
Because volunteers often care for stray animals in metro stations, underground parking lots, or areas with weak reception, the app adopts an **offline-first local JSON database** built with Zustand `persist` + `AsyncStorage` (`street-animal-local-db-v4`). Custom `partialize` and `merge` handlers exclude transient UI state (toast banners, modals) from disk writes while automatically hydrating Seed v4 profiles on a clean install.

### 6.2 Core Data Entities

| Entity | Key Fields & Data Structure | Purpose |
| :--- | :--- | :--- |
| **Cat / Dog (Animal)** | `id`, `name`, `breed`, `photoUri`, `photos[]`, `location { regionName, latitude, longitude }`, `locationHistory[]`, `vaccinations[]`, `scheduledVaccines[]`, `notes`, `interactionHistory[]`, `createdAt`, `isDraft` | Stores complete profile, photo album, GPS history, medical records, and bonding logs. |
| **Vet (Clinic / Doctor)** | `id`, `name`, `title`, `clinicName`, `regionName`, `address`, `phone`, `emergencyPhone`, `workingHours`, `latitude`, `longitude`, `assignedAnimalIds[]`, `services[]`, `completedCareCount` | Links regional veterinary support to neighborhoods and registered animals. |
| **App Preferences** | `theme ('light' \| 'dark')`, `language ('tr' \| 'en')` | Preserves visual theme and language preferences across sessions. |

### 6.3 Stability & Edge Case Handling
- **Empty State Protection:** Empty search queries or empty lists display clear icons and guidance messages instead of blank views.
- **Incomplete Form Handling:** Saving without entering a name creates an `Unnamed Cat/Dog (Draft)` entry flagged under the *Drafts* filter tab.
- **Sensor Permission Fallbacks:** Denied GPS or camera permissions are caught gracefully via `try/catch`, notifying the user via toast and permitting manual location entry.
- **Defensive Data Validation & XSS Escaping:** Array operations in `careAnalytics.js` and `catStore.js` validate inputs with `Array.isArray()`, and web Leaflet popups escape dynamic text via `escapeHtml()`.

---

## 7. Technical Challenges & Engineering Solutions

| # | Technical Challenge | Engineering Solution & Commit Reference |
| :-: | :--- | :--- |
| **1** | **`react-native-maps` Web Build Crash:** Native map modules caused Metro bundler failures during web export. | Isolated maps using platform-specific files (`CatMap.native.js` & `CatMap.web.js`) and removed hard-coded map providers so iOS uses Apple Maps and Android uses Google Maps cleanly (`4901d77`, `09708bb`). |
| **2** | **Mobile Browser Bottom Bar Overlap:** On iOS Safari and Android Chrome, browser URL bars covered bottom tabs. | Configured `public/index.html` with `viewport-fit=cover` and CSS `100svh`/`100dvh` dynamic heights, added `+26px` web tab padding, and added global header back buttons (`488b5eb`). |
| **3** | **Expandable Full-Screen Map & Inline Panning Conflict:** An initial full-surface overlay locked panning on the inline preview map and hid the dark expand pill on dark Apple Maps. | Restored full inline map panning/zooming (`scrollEnabled={true}`, ignoring `marker-press` in `onPress`), added a high-contrast white top-right `"Tam Ekran"` button plus a card-footer `"Haritayı Tam Ekran Büyüt"` bar, and created dedicated `FullScreenMapScreen.js` (`a075f83`, `a64e0c1`). |
| **4** | **Web Interactive Map & CARTO "API Key Required" Watermark:** The public web link initially lacked a geographic map, and CARTO tiles later returned *"API key required"* placeholders in browser requests. | Integrated `leaflet@1.9.4` with keyless official **OpenStreetMap** (`tile.openstreetmap.org`), added `ResizeObserver` (`invalidateSize()`), angular offset for overlapping sibling pins (Habeş & Tipsiz), and a CSS dark-mode tile filter (`.sat-map-dark`) (`1576d99`, `624f11c`). |
| **5** | **Schema Evolution & Stale Cache Data:** Early field names conflicted with updated store arrays, and old cached records persisted on test devices. | Introduced `SEED_VERSION = 'v4'` storage versioning and updated `careAnalytics.js` with defensive fallbacks verified by unit tests (`f23bc77`, `7c8d5d6`). |
| **6** | **Bilingual Translation Without Breaking Names:** Standard i18n only translated UI labels, leaving stored breeds and vaccine notes in Turkish. | Built `dynamicTranslator.js` to translate medical terminology and care notes at runtime while protecting proper names like *Habeş* and *Püskül* (`6b0dd51`). |
| **7** | **Cross-Platform Image Compatibility:** iPhone HEIC photos and Turkish characters in filenames caused bundling issues on Windows/Android. | Converted all bundled photos to standard JPEG with clean ASCII filenames (e.g., `avci1.jpg`) loaded via static `require()` (`783541a`, `7c8d5d6`). |
| **8** | **Expo SDK 58 Upgrade & 403 Preview Access:** External evaluators encountered 403 errors on private EAS Update links. | Upgraded all dependencies to Expo SDK 58 / React Native 0.88.1 (`expo-doctor` 20/20 passed) and deployed a permanent 24/7 public web demo via EAS Hosting (`3a123fd`, `9874fb5`). |

---

## 8. Quality Assurance, Bonus Aspects & Academic Integrity

### 8.1 Automated Unit Testing (`npm test`)
Core analytics and bonding logic in `src/utils/careAnalytics.js` is decoupled from UI components and verified by **5 automated unit tests** in `tests/careAnalytics.test.js`:

```text
> street-animal-tracker@1.0.0 test
> node --test tests/careAnalytics.test.js

✔ calculateCareAnalytics - boş veritabanında (initial state) sıfır değerlerini döndürmeli
✔ calculateCareAnalytics - null veya undefined parametrelerde çökmeden güvenli çalışmalı
✔ calculateCareAnalytics - kedi ve köpek etkileşim ile aşı sayılarını doğru toplamalı
✔ calculateCareAnalytics - store veri modeliyle (interactionHistory ve vaccinations) eksiksiz calismali
✔ calculateBondLevel - etkileşim sayısına göre bağ yüzdesini ve seviyeyi doğru hesaplamalı
ℹ tests 5 | pass 5 | fail 0
```

### 8.2 Academic Integrity & Originality Statement
**Street Animal Tracker** has been designed, architected, and coded originally by **Hakan Ural** (`0515240030`) for the `YBSB3015` Mobile Application Development course at **Istanbul University**. The repository was not forked or copied from any third-party project; all screens, reusable components, state stores, translation utilities, and unit tests were authored specifically for this academic submission.

---

## 9. Application Screenshots & UI Showcase (12 Functional Screens)

> All primary interfaces captured directly from the live application (plus adaptive Dark Mode & English localization). Tapping the inline map's **"Tam Ekran"** or **"Haritayı Tam Ekran Büyüt"** controls expands Screen 5 into the dedicated edge-to-edge **Full-Screen Map** (`FullScreenMapScreen.js` — Screen 12).

### Core Navigation & Registries

| 1. Home Dashboard (`HomeScreen.js`) | 2. Cats Registry (`CatListScreen.js`) | 3. Dogs Registry (`DogListScreen.js`) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/01-home-dashboard.jpg" width="230" alt="Home Dashboard" /> | <img src="docs/screenshots/02-cat-list.jpg" width="230" alt="Cats Registry" /> | <img src="docs/screenshots/03-dog-list.jpg" width="230" alt="Dogs Registry" /> |
| Minimalist hub with live counters, expandable action menus & Paw Passport preview. | Searchable cat list with 5 filter chips (All, Drafts, Location, Breed, Bond). | Amber-themed dog list with search, filters & quick status badges. |

### Clinics, Geospatial Map & Animal Profiles

| 4. Veterinary Clinics (`VetListScreen.js`) | 5. Interactive Map (`CatMapScreen.js`) | 6. Cat Detail (`CatDetailScreen.js`) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/04-vet-list.jpg" width="230" alt="Veterinary Clinics Directory" /> | <img src="docs/screenshots/05-interactive-map.jpg" width="230" alt="Interactive Geospatial Map" /> | <img src="docs/screenshots/06-cat-detail.jpg" width="230" alt="Cat Detail Screen" /> |
| Regional simulated clinics with assigned animal chips & clinic intake modal. | Live Apple/Google Maps (native) & OpenStreetMap (web) with full-screen expansion. | 5-level bond progress bar, Lightbox album, one-tap care actions & vaccine tracker. |

### Dog & Clinic Profiles + Registration Forms

| 7. Dog Detail (`DogDetailScreen.js`) | 8. Clinic Detail (`VetDetailScreen.js`) | 9. Add New Cat (`AddCatScreen.js`) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/07-dog-detail.jpg" width="230" alt="Dog Detail Screen" /> | <img src="docs/screenshots/08-vet-detail.jpg" width="230" alt="Veterinary Clinic Detail" /> | <img src="docs/screenshots/09-add-cat.jpg" width="230" alt="Add New Cat Form" /> |
| Canine-specific interactions (Walk, Fetch, Belly Rub, Treat) & health logs. | Working hours, address, assigned animals & simulated call safety guards. | Multi-photo picker, one-tap live GPS coordinates & Quick Save draft mode. |

### Dog Intake, Analytics & Adaptive Dark / English UI

| 10. Add New Dog (`AddDogScreen.js`) | 11. Paw Passport (`AnalyticsScreen.js`) | Bonus: Dark Mode & English UI |
| :---: | :---: | :---: |
| <img src="docs/screenshots/10-add-dog.jpg" width="230" alt="Add New Dog Form" /> | <img src="docs/screenshots/11-paw-passport-analytics.jpg" width="230" alt="Paw Passport Analytics" /> | <img src="docs/screenshots/12-dark-mode-english.jpg" width="230" alt="Dark Mode and English UI" /> |
| Canine registration form with breed chips, GPS tagging & photo support. | Care actions, completed/scheduled vaccines, top friend & neighborhood breakdowns. | Instant Dark Mode high-contrast UI & dynamic Turkish/English localization. |

> **Screen 12 — Full-Screen Interactive Map (`FullScreenMapScreen.js`):** Dedicated edge-to-edge route launched from `CatMapScreen.js` featuring floating back/shrink buttons, species filter chips, bottom legend, and one-tap marker recentering on both Native (`react-native-maps`) and Web (`Leaflet + OpenStreetMap`).

---

## 10. Weekly Git Commit History & References

### 10.1 Development Commit Timeline (60 Commits — Week by Week)

| Week / Date Range | Key Commit Hashes | Summary of Development Work & Changes |
| :--- | :--- | :--- |
| **Week 1** *(Oct 5 – Oct 7, 2026)* | `f75f6c2`, `99cce25`, `c262fa6` | Initialized Expo project structure, configured React Navigation (Bottom Tabs + Native Stack), and built initial Zustand + AsyncStorage store. |
| **Week 2** *(Oct 7 – Oct 8, 2026)* | `b508be9`, `4901d77`, `f5a42fc`, `83eabc4` | Separated `CatMap.native.js` and `CatMap.web.js`, integrated camera/gallery picker, multi-photo album, bond level bar, toast alerts, and delete confirmation modals. |
| **Week 3** *(Oct 11 – Oct 17, 2026)* | `9dd66fb`, `20b66f4`, `2816fa6` | Added completed & scheduled vaccination tracking, location history logs, Turkish-aware search bar, dog care actions, and full-screen Lightbox viewer. |
| **Week 4** *(Nov 2, 2026)* | `783541a`, `aa40b60` | Implemented Light/Dark adaptive themes, TR/EN localization dictionary, and converted HEIC images to cross-platform JPEG format. |
| **Week 5** *(Nov 14 – Nov 16, 2026)* | `e1280d5`, `3a438c7`, `89ccee4`, `f23bc77` | Created `feature/care-analytics-and-unit-tests` branch; built Paw Passport analytics engine and 5 unit tests; merged cleanly into `main` (`89ccee4`). |
| **Week 6** *(Nov 18 – Nov 20, 2026)* | `3ff8152`, `7c8d5d6`, `09708bb`, `6b0dd51`, `a8233a8`, `5c66feb` | Added 6 real Istanbul community animals with local photos, 3 simulated regional vet clinics, dynamic content translator, and minimalist Home expandable menus. |
| **Week 7** *(Nov 24, 2026)* | `3a123fd`, `b00122a`, `9874fb5` | Upgraded project to Expo SDK 58 & React Native 0.88.1 (`expo-doctor` 20/20); deployed EAS Update OTA and 24/7 EAS Hosting live web demo. |
| **Week 8** *(Nov 29, 2026)* | `488b5eb` | Optimized mobile web browser viewport (`100svh`/`100dvh`) for iOS Safari/Android Chrome bottom bars and added global header back buttons. |
| **Week 9** *(Dec 1, 2026)* | `a075f83`, `5a8b7af`, `a64e0c1` | Added tap-to-expand Full-Screen Map (`FullScreenMapScreen.js`), restored inline map panning/zooming with high-contrast expand buttons, and updated modal SDK label. |
| **Week 10** *(Dec 9 – Dec 10, 2026)* | `1576d99`, `624f11c` | Integrated real interactive `Leaflet + OpenStreetMap` web map (keyless tiles + CSS Dark Mode filter + sibling pin separation) and embedded all 12 application screenshots into `README.md`. |

### 10.2 Official References & Documentation
- Meta Platforms, Inc. (2026). *React Native Documentation (v0.88).* https://reactnative.dev/docs/getting-started
- Expo. (2026). *Expo SDK 58, EAS Update & EAS Hosting Documentation.* https://docs.expo.dev/
- Pmndrs Open Source Collective. (2026). *Zustand State Management & Persist Middleware Documentation (v5).* https://zustand.docs.pmnd.rs/
- Software Mansion & React Navigation Contributors. (2026). *React Navigation Documentation (v7).* https://reactnavigation.org/docs/getting-started/
- React Native Community. (2026). *AsyncStorage & React Native Maps Documentation.* https://react-native-async-storage.github.io/async-storage/
- Agafonkin, V. & OpenStreetMap Contributors. (2026). *Leaflet JS (v1.9) & OpenStreetMap Tile Usage Documentation.* https://leafletjs.com/
