# Jonaki Kids — First Version Plan

## Implementation

Build a small offline-first Android learning journey with Expo Router, React Native, TypeScript, and local JSON. The root route is a two-second splash, followed by onboarding on first launch and the adventure map thereafter. Onboarding choices are stored locally with AsyncStorage. Lesson content is imported from `data/lessons.json`; no remote content or network request is needed for the five-screen flow.

The app lives in `apps/kids/` when mirrored into the Jonaki fork. Shared UI lives in `components/`, tokens in `constants/jonaki.ts`, screen routes in `app/`, lesson data in `data/`, and bundled artwork/fonts in `assets/`. `Mascot` is the replacement seam for future Lottie/Rive animation states.

## Design

**Design movement:** an illustrated Bengali children's storybook turned into a living adventure map.

**Core principles:** warm and safe, Bengali-first with English always present, playful without clutter, and gentle when a child needs another look.

**Color philosophy:** Deep Plum creates a magical night-sky anchor; Cream keeps reading warm instead of stark; Peach and Bright Yellow make actions and celebration feel sunny; Olive communicates patience rather than punishment; Fresh Green and Sky Blue turn progress into a living landscape.

**Layout paradigm:** portrait, one-handed, storybook panels over a winding map path rather than dashboard grids.

**Signature elements:** the glowing firefly mascot, dotted winding lesson trail, and paired Bengali/English copy blocks.

**Interaction philosophy:** every action is a small invitation. There are no timers, visible scores, ads, or punitive error states. Missed answers use Olive and "আবার দেখি / Let's look again".

**Animation:** soft mascot breathing on idle, gentle node pulsing, short button press scale, and a celebratory star reveal. The current image mascot keeps these seams ready for future Lottie files.

**Typography:** Nunito for English and Hind Siliguri for Bengali, with Bengali primary and slightly larger on lesson content.

**Brand essence:** a warm light for children learning independently in Bangladesh; playful, kind, adventurous.

**Brand voice:** direct, encouraging, and never clinical. Example: "দারুণ!" / "Yes!" and "আবার দেখি" / "Let's look again".

**Wordmark:** the Bengali name `জোনাকি` sits as the hero wordmark beneath the firefly, with a small English companion only where space allows.

**Signature brand color:** Deep Plum `#4C2148`.

## Branch sequence

- `feature/splash`: app shell, bundled fonts/assets, mascot component, splash.
- `feature/onboarding`: child name, character, language selection, local persistence.
- `feature/home-map`: winding map, lesson nodes, current/locked/completed states.
- `feature/lesson`: local JSON lesson, bilingual card, audio affordance, next action.
- `feature/level-complete`: celebration, stars, return to map.
