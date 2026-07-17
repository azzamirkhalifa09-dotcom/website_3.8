# 🏗️ Visual Builder - Progress Tracker

## Fase 1 ✅ — Pondasi Editor (SELESAI)
- [x] `src/types/editor.ts` — Type definitions
- [x] `src/contexts/EditorContext.tsx` — Editor state management
- [x] `src/components/editor/EditableElement.tsx` — Selectable element wrapper
- [x] `src/components/editor/ElementToolbar.tsx` — Floating toolbar with actions
- [x] Wire up EditorProvider + ElementToolbar in ClientLayout
- [x] Fix: useLayoutEffect for toolbar positioning
- [x] Fix: Ctrl+V paste handler
- [x] Fix: liveEditMode guard in registration
- [x] Fix: Delete action (hide via context state)
- [x] Fix: Visibility reads from context state
- [x] Fix: Remove dead code, deduplicate paste logic

## Fase 2 ⬜ — Drag & Drop
- [ ] Install `@dnd-kit/core`, `@dnd-kit/sortable`
- [ ] Create drag handle & overlay
- [ ] Implement section reordering via DnD
- [ ] Snap to grid

## Fase 3 ⬜ — Resize
- [ ] Add resize handles to selected elements
- [ ] Width/height constraints
- [ ] Aspect ratio lock

## Fase 4 ⬜ — Rotate
- [ ] Rotation handle
- [ ] Angle snapping

## Fase 5 ⬜ — Layer Manager
- [ ] Layer panel (Z-index tree)
- [ ] Lock/unlock, hide/show from panel

## Fase 6 ⬜ — Property Panel
- [ ] Typography, colors, spacing, border, shadow
- [ ] Animation picker, real-time preview

## Fase 7 ⬜ — Media Manager
- [ ] Media library, folders, upload, preview
- [ ] Search, filter, rename, delete, compress

## Fase 8 ⬜ — Page Manager
- [ ] Multi-page, SEO, URL, favicon

## Fase 9 ⬜ — Reusable Components
- [ ] Component library, insert, edit

## Fase 10 ⬜ — Theme Manager
- [ ] Global theme, colors, typography, dark mode
