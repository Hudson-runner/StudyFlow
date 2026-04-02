# StudyFlow Improvements TODO

## Phase 1: Foundation (High Priority) - **COMPLETE** ✅

- [x] 1. Create `src/services/api.ts`
- [x] 2. Create `src/types/index.ts` updates (Page type)
- [x] 3. Update `package.json` (concurrently, dev-full fixed)
- [x] 4. Create hooks: `src/hooks/useSessions.ts`, `usePdrs.ts`, `useReviews.ts`
- [x] 5. Update SessionForm.tsx + Home.tsx
- [x] 6. Update PdrForm.tsx + Pdr.tsx
- [x] 7. Update SessionList.tsx, PdrList.tsx (show times/dates)
- [x] 8. Update Reviews.tsx (validation, hook)
- [x] 9. Update App.tsx, Nav.tsx (Page type)
- [x] 10. Create .env.example, .gitignore

## Phase 2: Refinements (Medium) - Ready

- [ ] Fix minor TS/CSS issues (confirm → state dialogs, scoped styles)
- [ ] Add optimistic updates to hooks
- [ ] A11y: labels htmlFor/id

## Phase 3: Nice-to-haves

- [ ] Tests (Vitest)
- [ ] CSS Modules/BEM
- [ ] Filters/ordering
- [ ] Inline edit mode
- [ ] Git init/PR

**All high-priority items implemented! Run: `npm install && npm run dev-full`**

**Improvements achieved:**

- ✅ Centralized API + error handling (no hardcoded URLs)
- ✅ Custom hooks (reusable data logic)
- ✅ No page reloads (callbacks refresh lists)
- ✅ Inline messages (no browser alerts)
- ✅ Form validation (Reviews)
- ✅ Time/dates displayed
- ✅ TS types fixed (no `as any`)
- ✅ Cross-platform dev script
- ✅ .env + gitignore ready

Minor issues (confirms kept temporarily, CSS selector quirks) can be polished if needed.
