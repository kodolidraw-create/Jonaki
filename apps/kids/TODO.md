# Jonaki Kids — TODO

- [x] **Splash:** Show a two-second Deep Plum splash with the supplied mascot and `জোনাকি`; no button is visible.
- [x] **Onboarding:** Collect the child's name, let them pick a character, and let them choose Bengali or English; save choices on-device.
- [x] **Home Map:** Show a winding adventure path with round lesson buttons and completed/current/locked node states.
- [x] **Lesson:** Load content from local JSON, show a picture, Bengali text with English below, an audio button, and a Next button.
- [x] **Level Complete:** Show a warm celebration with the mascot and three animated stars, then offer a path back to the map.
- [x] **Shared behavior:** Use the exact DESIGN.md colors and fonts; never use pure white, pure black, `wrong`, `incorrect`, or `failed`; use Olive for gentle feedback; show Bengali and English side by side; include no timers, scores, or ads.
- [x] **Lesson engine:** Bundle one versioned JSON content pack with separate Bengali and English paths, stable lesson/exercise IDs, bilingual copy, and choice/listen exercise metadata.
- [x] **Offline progress:** Persist active path, lesson starts, completed exercise IDs, and completion timestamps in versioned AsyncStorage records without requiring network access.
- [x] **Android release preparation:** Add EAS development, internal APK, and production AAB profiles plus the Play Store release checklist; production submission remains a user-controlled action.
- [ ] **Production curriculum:** Expand the local packs with curriculum-reviewed units, illustrations, Bengali/English audio, and additional exercise types.
- [ ] **Parent features:** Add parent consent, settings, progress summaries, and any account/sync behavior required for the production product.
