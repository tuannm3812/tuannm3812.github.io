# Design Decisions

Dated decisions by Mike about how the site looks and what it features, newest
first. Each entry says what it supersedes. Rules live in
[12](12-design-guideline.md) and [13](13-ui-patterns.md); this file records who
decided and when.

## 2 January 2027 — Dinksight is finished

Mike finished Dinksight and asked for the site to match. It leaves the "Building
now" band, which is removed, and joins Selected work as the ninth project, after
AI Meal Planner. Its "Not yet" line says that automatic bounce finding missed
its bar. The resume line changes from "Building" to "Built". Mike also merged
the 1 January redesign ("ok merge"), including the poster-led Projects page.

## 1 January 2027 — New look from the results website format, no dark mode

Mike asked to restyle the portfolio in the format of his own website guideline
(the "Results website starter" behind his ADAS and quant sites). He compared old
and new versions of Home and Projects and said "go". Decided by him:

- **Format:** dark opening band with one wide drawing, full-width colour bands,
  headings that state a finding, Google Sans. Rules in
  [12](12-design-guideline.md).
- **Opening drawing:** loops all the time, with no caption and no buttons.
- **Heading:** "Seven years in business, then I started building AI".
- **Dark mode:** removed.
- **Logo:** the name is "Mike Nguyen". From six new ideas he picked number 1: a
  rising line chart that reads as the N of Nguyen and ends at the amber dot. It
  replaces the December mark (a line fitted through scattered points). The
  opening drawing ends on the same shape.
- **Poster links:** project cards show a Poster link again.
- **Projects page:** Mike asked for better content and visuals there ("they are
  really important"). All eight selected projects show at once, each with a
  finding as heading and a "Not yet" line. He found redrawn charts not
  insightful and asked for his landscape posters, so each row leads with the
  poster, large, and a click opens it at full size.
- **Projects opening band:** he asked for a better one than "Everything I've
  built" with project counts. Now "Work you can check" over a moving strip of
  the posters; the counts are text links. Awaiting his review.

Experience, Blog and Contact were built in the same format without a preview
first, so they are his to review in the pull request. Supersedes the 13 December
clean redesign, its logo and its icons.

## 29 December 2026 — Newest landscape posters

Mike asked why the site did not use his latest landscape posters. AI Meal
Planner and SpecPilot move from the top of a portrait poster to their landscape
builds; Agent Harness and Text-to-SQL move to their newest landscape builds.
Sydney Transit Lakehouse replaces its architecture diagram with the 28 December
poster, with its photo credit under the project text. Dinksight gets a landscape
version of its 3 December portrait, same content, approved by Mike. Wildfire is
still portrait only; its public copy no longer shows a student email or the
supervisor's name. Supersedes
the poster lists in the 13 December entry below.

## 13 December 2026 — Landscape poster thumbnails (awaiting review)

Mike asked for "beautiful landscape posters" as project thumbnails, then said
to use his own posters, landscape or portrait, rather than drawn posters or deck
covers. Landscape posters: Text-to-SQL, Agent Harness, Sydney Transit Lakehouse,
Kiva, FarmLens, CircleU. Portrait posters, shown as their top section in the
card: Dinksight, AI Meal Planner, Wildfire. The Smart Intersection Concept keeps
its deck cover and Half-time Briefing its screen capture, since neither has a
poster. Pocket Dojo has none either, so it keeps the site's drawn cover. The
full poster still opens on click.

## 13 December 2026 — Clean redesign (DeepMind-inspired), new logo, Material icons

Mike asked for a very clean UI in the spirit of Google DeepMind's website, then
said "ok do that" to the proposal's defaults. Inspiration only: no DeepMind or
Google marks, colours or assets.

- **Type:** headlines in Figtree Medium (500), large and tight (`.display-title`,
  `.page-title`, `.section-title` in `src/index.css`), sentence case.
- **Space and page:** plain white page, about 120 px between Home sections, thin
  plain header, plain text nav (active page darker, not a pill).
- **Buttons:** pills; dark filled for the main action, grey outline for the second.
- **Cards:** borderless. Poster or cover on a soft grey mat (`.media-mat`, 20 px
  corners) above label, title, one line, neutral grey tags and links.
- **Handwriting:** one Caveat accent per page, in its h1 only. Handwritten
  eyebrows and the amber key-term marker are gone (key terms are semibold).
- **Home:** full-width hero, wide rounded photo, three poster cards, How I work
  as three numbered columns, plain closing line.
- **Projects:** the interactive poster gallery moved here from Home and leads
  the unfiltered page; cards skip projects it already shows. Its own group filter
  was dropped (the page filter remains).
- **Logo:** option L3 / R2 — grey scattered points with one blue line fitted
  through them, ending in the amber full stop, beside "Mike" in Figtree Medium.
  Supersedes the 29 Nov wordmark and the tn favicon. Mark files are in the
  project's shared folder (`portfolio-redesign/deepmind-clean-2026-12-12/logo-l3/`).
- **Icons:** Google's Material Symbols (Rounded, Apache-2.0) in brand blue,
  outline for running content and a filled soft-blue tile with the amber dot for
  feature lists. Supersedes the Lucide-over-amber-dot set (18 Nov). GitHub and
  LinkedIn stay Lucide; Kaggle stays the drawn "k".
- **Motion:** only the hero fades in on load; reduced motion is respected.
- Folds in draft PR 12 (plain backdrop, grey tags, unboxed lists).

## 29 November 2026 — Wordmark: underline into the full stop

Of five creative takes on "Mike.", Mike chose option 2: one blue underline under
the name that lifts into the amber full stop (`src/components/artwork/Wordmark.tsx`).
He considered an amber dot on the "i" and chose the full stop instead, which
keeps the wordmark and the tn favicon one family and stays clear of
liwang.design's dot-on-i logo. Do not move the dot onto the i.

## 28 November 2026 — Personal logo and a cleaner layout (mock, awaiting review)

Inspired by liwang.design (borrowing the approach, not the look). Mike chose a
logo pair: the "Mike." wordmark (Figtree Black, brand blue, amber full stop) in
the header, and a round-stroke "tn" monogram in a blue tile, also ending on the
amber dot, as favicon (`public/favicon.svg`) and avatar. The amber dot is the
one signature; amber is otherwise kept for small "live" signals (the
"Open to work" header status). The mock in this branch also: drops the backdrop
grid for plain paper, makes nav plain text with the active page in blue, shows
tags in neutral grey instead of four group colours, unboxes project cards and
index lists (thin dividers instead of cards), turns the "How I Work" connector
grey and replaces the warm closing band with a top rule (both supersede 24 Nov
if approved), and opens the intro with "I'm Mike." Measured results stay.

## 24 November 2026 — Home: gallery, numbered habits, closing band

Mike reviewed a Home mock. Rejected: a proof strip under the hero (employer
logos plus result facts); do not propose it again. Approved: the gallery gives
the image about 60% of the width in a white card, small poster thumbnails
replace the text tabs, projects crossfade and swipe on phones; "How I Work" is
three numbered steps joined by a dotted amber line; a warm-tinted closing band
ends the page; the hero photo is brightened. Gallery images are landscape
posters (his choice over portrait): Text-to-SQL and Agent Harness now use their
landscape poster builds. AI Meal Planner and Wildfire have portrait posters only,
so the gallery shows the top of each until landscape versions exist.

## 23 November 2026 — Refinement plan, phase 1 quick fixes

Mike asked for a review of the whole interface and chose a phased plan (six
phases, one pull request each). Phase 1, approved with "go": the Home gallery
follows the flagship ranking, so Text-to-SQL leads and FarmLens joins; the three
focus cards under the hero buttons are removed because the roles line and photo
caption already say the same; on phones, scrolling tab and filter rows fade at
the right edge and project cards put tags on a full-width row; the footer sits
at the bottom of the viewport instead of the page being forced a screen taller.
Later phases (proof strip on Home, Kaggle results, deck covers, blog) each need
a mock or material from Mike first.

## 18 November 2026 — Which projects to feature

Mike set the project ranking: Text-to-SQL is the flagship. FarmLens, built at
OpenAI Builder Days, is the more complete of his two products there, so it joins
Selected Work with a Hackathon label and its own cover. FireLens 3D, the other
Builder Days product, is an unfinished draft and stays off the site. Spatial
Brain (UNSW AiSoc hackathon) had weak output, so it drops from a Hackathons card
to a plain Other Projects row. Half-time Briefing (Microsoft x Premier League)
is added to Hackathons & Events. FarmLens and Half-time Briefing were missing
because the sync had failed on them; their entries were added by hand from
`PROJECT_COPY_OVERRIDES`, so the next sync reproduces them.

## 18 November 2026 — Projects layout, real posters, no logos on personal work

Mike first picked a "feature + 2x2" Projects layout, then asked for smaller
cards since the Home gallery already shows the big posters. Selected Work and
Hackathons now use compact cards (small thumbnail left, copy right) in two
columns; Kaggle shows its
top 6 with "Show all" (Playground Series inside); Other Projects are compact
index rows like Coursework. He also flagged that Text-to-SQL, Agent Harness and
Wildfire showed drawn placeholders despite having posters: the poster lookup
matched gallery titles, which changed to card titles on 17 Nov. It now matches
on the card title, with a test. Logos: CircleU shows UTS (built in the UTS Apple
Foundation program); self-initiated work such as AI Meal Planner carries no
logo, since its label already says Self-Initiated.

## 18 November 2026 — Clean blue-and-amber icons; project sync is manual

Mike found the hand-drawn icons flawed and asked for a polished version that
keeps the brand colours. Of three clean options (line plus amber dot, line in an
amber tile, white on a solid blue tile), the first was built, as the closest to
the existing look: Lucide line icons in brand blue, stroke 1.75, over an amber
dot, in `src/components/artwork/SketchIcon.tsx` (the Kaggle "k" is drawn to
match). Supersedes the sketch set below. The set is saved, light and dark, in
SVG and PNG, under `artwork/icons/` in the project's shared files.
He also asked whether the weekly project sync is still needed. It is now
manual only and opens a pull request, because every new project needs a
hand-written card anyway.

## 18 November 2026 — One sketch icon set; no resume button on Home

Mike asked for every icon to be sketchy, in the site's blue and amber, and
consistent everywhere. The two sketch sets were merged into
`src/components/artwork/SketchIcon.tsx` (18 icons), now roughened and traced
twice, and used on Home, Experience, Contact and the footer; the standalone SVGs
in `public/assets/artwork/` were regenerated. Controls and arrows stay Lucide.
He also removed the Download Resume button from Home. With the Experience
button already gone, no page links the PDF now; it is still served at its URL. He approved merging PR #4.

## 18 November 2026 — Sketchy blue and amber contact icons

Mike agreed to drop the phone number from Contact. He first asked for official
brand marks on the profile icons, then chose instead to draw them all as
sketchy icons in the site's blue and amber. Email, LinkedIn, GitHub, Kaggle and
location now use `src/components/SketchIcon.tsx` on Contact and in the footer:
an amber marker blob behind a roughened, double-traced brand-blue pen line.
Supersedes the Lucide glyphs there and the short-lived official-marks version.
Experience and project-card org logos stay mono brand blue (17 Nov decision).

## 17 November 2026 — Blog and Contact follow the card rules

Defaults taken while Mike asked to "continue next work": blog posts use the
same 3-tag vocabulary as project cards and a kind label (Field Note,
Achievement, Event) so his LinkedIn posts can join as Achievements and Events;
meta lines use sentence case, not uppercase tracking. Contact drops the phone
number (as the resume PDF already does) and lists Email, LinkedIn, GitHub,
Kaggle and location. Mike confirmed on 18 Nov.

## 17 November 2026 — Card content rules and colour-grouped tags

Mike approved the "Project card content guideline" doc: fixed card slots,
project-named titles, one-sentence descriptions with no model names, and
exactly 3 generic tags from a fixed list of 40 in five colour groups (down from
163 tags). The Home gallery uses the same tags. Defaults taken where he did not
pick: 3 tags per card (2 on index rows), the five groups as drafted, and Python
as the third UTS Tech Festival tag until he confirms the tools. Supersedes the
per-project stack lists on cards and the old category filter.

## 17 November 2026 — Option E type and the Selected work gallery

Mike chose option E from the type studies, and then refined the gallery over
several rounds.

- Figtree replaces Outfit. It is the closest licensable match to the Google Sans
  in his decks. Caveat handwriting plus an amber hand-drawn underline is the
  accent ("messy data", "working answer", gallery labels).
- Positioning: AI builder, ML engineer, AI consultant. The hero copy is
  business-facing.
- Home "Featured projects" became the Selected work gallery: a filter, a
  numbered project index, a poster thumbnail with arrows, and a fixed story
  block. Public content rules are in [12](12-design-guideline.md#public-content-mike-17-nov).
- Mike removed in review: client names, "UTS HPC", the metrics row, the
  "Poster and deck" caption, Poster and Deck buttons, and the "Tech stack" and
  "My role" labels. He chose role titles over team size.
- The Terminal-Bench harness and wildfire research are flagship (3 stars) and
  tagged self-initiated. They are private repos, so they link their posters.

## 17 November 2026 — Keep the original look; flagship is self-initiated work

Mike, after seeing the Swiss index build: refine the original site instead of
changing so much. He prefers its modern font (Outfit).

- Reverted to the original styling: Outfit, rounded cards, cover images on
  Home, the original header and footer. Supersedes "Swiss index" (16 Nov).
- `ui-audit` keeps only the static-Firebase rule; the Swiss style rules are gone.
- Kept from Phases 0–1, in the original style: origin groups on Projects,
  Playground Series as one table, a Download Resume button, the roles eyebrow,
  and the content fixes.
- Flagship: BirdCLEF is a Kaggle entry; Solana and Airbnb ELT were coursework.
  None of the three is flagship now.
- Mike has newer free-scope work to feature, such as the Terminal-Bench agent
  harness and the active-fire research. He wants slide decks or previews shown
  for them. Those repos are private, so how they appear is still open.

## 17 November 2026 — Phase 1 defaults (partly superseded above)

Mike said "ok" to Phase 1 without answering the roles and lineup questions, so
these drafts are live on the branch and easy to change.

- Hero roles line: "Applied AI Engineer · ML Engineer · Data Engineer". Work
  rights are left out until Mike gives the wording.
- Flagship order: Text-to-SQL, CircleU, AI Meal Planner, BirdCLEF, FarmLens
  (shows once its card syncs), UTS TechFest, Solana. Airbnb ELT drops to the
  Coursework group, per Mike on 16 Nov.
- Origin comes from the Mac folders. Text-to-SQL and Meal Planner sit in
  "1. Study" but count as self-initiated because their topics were free.
  Repos not on the Mac (Solana, Sydney Rainfall, TikTok Semantic, AfriWeave,
  Apple Foundation Agent, VisionVoice, Flickr8k, YouTube Snowflake) show under
  "Other projects" until Mike says where they came from.
- Playground Series episodes are one table, not seven cards.

## 17 November 2026 — Phase 0 defaults (awaiting confirmation)

Mike said "start now" on the recruiter hub plan without answering the open
guideline questions, so Phase 0 uses the recommended defaults. Each can be
reversed.

- Keep the site's own Swiss look; share only the method (workflow, patterns,
  decisions log) with the deck kits, not their palette or Google Sans.
- Four numbered docs (12–15) plus `ui-audit`, rather than one long file.
- Show the live project count on the site.
- Review lessons go to `docs/working/ui-lessons/` and become rules only after
  approval.

## 16 November 2026 — Recruiter hub and content priorities

- The site is a hub for recruiters, hiring managers and technical interviewers.
- Self-initiated work leads. Coursework is not the priority.
- Text-to-SQL Agent and AI Meal Planner were free-topic and stay flagship.
  Airbnb ELT was a set assignment and leaves the flagship list once a
  replacement is chosen.
- Kaggle projects are classified (featured, simulation, Playground Series).
- LinkedIn posts are to be reused as short blog notes.

## 16 November 2026 — Swiss index chosen

Mike picked "Swiss index" from three hero mocks (Swiss index, Notebook, Model
card). Paper white, near-black, the brand blue as the only accent, Archivo
display type, hairline rules, a visible column grid, flagship work as a ranked
index. Supersedes the October Aurora proposal.

## 22 October 2026 — Aurora rejected

PR #2's dark-first style with gradients, glow blobs and glass cards was
rejected. Glow, gradients and glass are not to be offered again. Flagship
projects on top, ranked by `projectPriority.ts`, was kept.
