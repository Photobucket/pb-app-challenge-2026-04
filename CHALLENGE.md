# Photobucket Mobile Tech Lead — Coding Challenge

## Format

- **60 minutes**, in person
- Use whatever AI tools you want — we expect you to use them
- Think out loud as you work
- We'll do a short debrief at the end

## The problem

Build out the **Library** screen. It should present the entire photo library as one dense, scrollable grid sorted by date, newest first, and feel like the iOS / Google Photos "all photos" view: instant to open, smooth to scroll through ten thousand items, with month headers, pinch-to-resize cells, and a draggable scrubber on the right edge that jumps you to any month in seconds.


### User story

> As someone with a huge photo library, I want to scroll the whole library, pinch to see more or fewer per row, and grab the right edge to fly back to any month — without the app stuttering or hanging on the network.

### Functional requirements

1. **Single grid, newest first**, with **sticky month headers** ("May 2026", "April 2026", …) separating runs of photos from the same month. Use the existing brand tokens.
2. **Pinch to change column density** between at least three settings (e.g. 2 / 3 / 5 columns). The photo under the user's fingers should stay roughly under their fingers — don't snap the viewport to the top.
3. **Month scrubber on the right edge.** Touch-and-drag shows a floating label of the month under the finger; release jumps the grid to that month. Hidden by default; appears while scrolling or while the user is dragging.
4. **Pagination.** The query exposes `first` / `after` / `since`. You decide when to fetch what. The grid must not block while a page loads, and re-renders must not jitter the scroll position.
5. **Scrubbing to an unloaded month must still work.** If the user grabs the scrubber and lands on a month whose photos aren't in the cache yet, drive the load and land them on the right place when it arrives. Loading state is fine; a frozen UI is not.

### What makes this hard, and why we put it in

A correct implementation has to get three things right that AI tools routinely botch:

- **10k items.** Cells must recycle, item heights must be known (or measured cheaply), and thumbnails must be sized to the cell. 
- **Pinch + scroll + scrubber on the same surface.** Three gestures competing for the same view. You'll have to think about which one wins and when, and what "anchor" means when the cell size changes.
- **Random access into a cursor-paginated stream.** `after` is opaque — you can't seek to "March" directly. The schema does give you `since`; use it, work around it, or argue why you don't need it. Either way, have a story for how the scrubber resolves to a query.

### What we are NOT asking for

- No upload, edit, delete, share, or selection.
- No full-screen viewer. Tapping a thumbnail can be a no-op.
- No auth, no settings, no theming beyond the existing tokens.
- No backend changes. If the schema feels limiting, say so and work around it.

### Stretch (only if you have time)

- Smooth animated transition between column densities (not just a jump).
- Pre-fetch the page above and below the viewport so scrolling never reveals a blank cell.
- A small "jump to top" affordance after the user has scrubbed far away.
- Empty / loading / offline states.

### Non-functional notes

- Feel responsive on a mid-tier device.
- Should work for libraries up to ~10,000 photos.
- Network may be slow or intermittent.

## What's already set up

- Expo app with a single Library tab (stub screen — you fill it in)
- Apollo Client wired to an in-process mock GraphQL server
- ~10000 mock photos across varied timestamps
- GraphQL schema — see `schema.graphql`
- Brand tokens — see `src/theme/tokens.ts`

## How we'll evaluate

Not going to surprise you — here's roughly what we're looking at:

- How you interpret the spec
- How you direct AI vs. drive yourself
- Whether you catch what AI gets wrong
- The reasoning behind your choices

We care more about *how* you build than how much you finish. Thoughtful and incomplete beats rushed and done.

## Guidance

- Think out loud. Tell us what you're trying, what you decided, what you're punting. Treat us like a pair, not a panel.
- If something in the spec is unclear, ask. Or make a call and tell us why.
- If you decide to use or skip an AI tool for a given task, that's fine — just share your reasoning.
- Don't over-invest in polish. Working > pretty.

Good luck.
