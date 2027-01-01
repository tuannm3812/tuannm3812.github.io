# Design Guideline

Status: current since 1 January 2027. The look follows Mike's "Results website
starter", the format he made for his ADAS and quant project sites. It replaces
the Swiss index and the clean redesign of December 2026.

## How the rules are layered

1. **This file** holds the rules every page follows.
2. **`src/index.css`** holds the tokens (`@theme`) and the shared blocks.
3. **[Design decisions](15-design-decisions.md)** records what Mike approved and
   when. A newer decision there wins over this file.

## Who the site is for

A recruiter decides in 10 to 30 seconds whether you fit. A hiring manager spends
3 to 5 minutes deciding whether you can build what the team needs. A technical
interviewer spends longer checking that the work is real. Every section has to
earn its place against one of those three readers.

## Page shape

- Sticky menu, current tab filled blue. On a phone the tabs have their own row
  and only that row sticks.
- A dark opening band: the heading left, one short paragraph right, and one wide
  drawing under them. Each page has its own drawing that explains something.
- Full-width bands after that: white, light blue or pale. Neighbours differ.
- A band starts with a small upper-case section name above a heading. The
  heading says what the section shows, not only its topic. The intro sits in the
  right column (`BandHead`).
- A dark closing band with the contact line.
- Content is at most 1240 px wide. Cards have 20 px corners and no shadow.

## Colour: one meaning each

| Token | Used for |
| --- | --- |
| `brand` `#0540f2` | Links, the current tab, main buttons and main shapes |
| `sky` `#6d93ff`, `sky-light` `#bccfff` | Drawings, the light band, text on dark |
| `deep` `#0b1440`, `field` `#101c58` | Dark bands, main text, the drawing strip |
| `soft` `#525c7c` | Second-level text |
| `pale`, `line`, `grey` | Pale band and cards, hairlines, quiet shapes |
| `alert` `#f59e0b` | A person should look here: a flagged record, the answer in the logo, "Open to work" |

- Light only. `ui-audit` fails on `dark:` classes.
- No gradients, glow, glass, blur or shadows.

## Type

- Google Sans for everything. Caveat for one handwritten phrase per page, in the
  `h1` only (`.hand`).
- Sizes: 15, 17 (body), 20, 26, 34, 48 and 60 px. Nothing smaller than 15.
- Sentence case. Upper case only for the small section name.
- Two or three marked key terms in a paragraph at most.

## Drawings and icons

- A drawing has to explain a step or show real counts. No small icons beside
  text or in the menu. Employer and university logos on Experience are fine.
- The Projects and Experience squares are counted from the data: one square is
  one project, or one month.

## Content and evidence

- Each section answers one reader question ([patterns](13-ui-patterns.md)).
- Self-initiated work leads. Coursework is shown last unless it was a
  free-topic assignment.
- Project titles name the work. The one-line impact says what it does or found,
  with no adjectives.
- Every number on the site is computed from data or traced to a source in the
  repo. No hand-typed counts that can drift.
- Don't repeat: a subtitle never restates its title, and a card's bullets never
  restate its impact line.
- Two or more items are a list or tags, never "a; b; c" in one sentence.

### Public content (Mike, 17 Nov)

These rules apply to the Home "Selected work" gallery (`src/data/selectedWork.ts`)
and to any project copy.

- **No client or sponsor names** anywhere in the copy. Lead with the project's
  topic and its tech stack. Posters may carry the names they already show.
- **No internal details**: no university HPC or internal servers, no private
  repo links (link the hosted poster instead), and no unpublished client numbers.
- **Collaborators** are named only with their consent.
- **The headline block** has four lines, always in this order:
  1. Label: Title Case, `Type of Work · Problem Area`.
  2. Title: the project's name.
  3. Subtitle: the finding, 15 words or fewer. It is the heading on Projects.
  4. Role: a role title only, such as "Lead AI Engineer". Use "Lead" when Mike
     led the team, and leave out team size.
- **Poster first** (Projects): Mike's landscape poster is the picture, about 60%
  of the row, and a click opens it at full size. Each poster needs a 1200 px
  `-thumb.webp`, a 1600 px `-large.webp` and a full JPG; a test checks the files.
  Charts redrawn from the posters were tried and dropped on 1 January 2027.
- **Story**: one or two short sentences each for question, built, result and
  "not yet" (the main limit, from the poster). Mark one or two `[[key terms]]` per sentence; they show with a blue highlighter stroke.
- **No metrics block and no format caption.** The links are Full poster (Poster on
  Home), Live demo
  and Code, and each is left out when it does not exist.
- **Stack**: 3 public tools as plain text after the role. Leave out hosting and
  compute.

## Project cards (Mike, 17 Nov)

Every project card and Home gallery entry follows these rules. The copy lives in
`src/data/projectCards.ts` (keyed by the source title) and the tag list in
`src/data/tagVocabulary.ts`; `src/data/projectCards.test.ts` fails the build on
any break.

- **Where a project shows:** `src/lib/projectPage.ts` gives each one a single
  place: Selected work, Building now, a hackathon card, or a row in the list.
  A row has title, description and tags.
- **Label:** `Type of Work · Origin`, built from the first tag's group and
  `projectOrigin.ts` ("Machine Learning · Hackathon").
- **Title:** the project, not the event ("Kiva Loan Funding Speed", not "UNSW
  MA Hackathon 2026"). No "Kaggle", years or course codes. Six words at most.
- **Description:** one sentence, 8 to 14 words, saying what it does or found.
  No model, library, client or sponsor names, no internal infrastructure, no
  jargon a non-ML reader would stop on.
- **Tags:** exactly 3 from the fixed list, main skill first, then method, then
  tool. Generic over specific: "Gradient Boosting", not LightGBM. Named tools
  only when recruiters hire for them by name. No topics, datasets or sponsors.
- **Tag groups:** the Projects filter uses the first four groups in
  `tagVocabulary.ts`. Tags are plain text with no colours.
- **New tags** are added to `tagVocabulary.ts` by decision first, then used.
- **New repos** need a `projectCards.ts` entry before they appear; the test
  names any project that has none.

## Motion

- The Home opening drawing loops. A click or Enter pauses it, it stops off
  screen, and visitors who ask for less motion see its last scene, still.
- Nothing else moves by itself, and nothing waits for a scroll to appear.

## Performance

Firebase stays off the critical path (see `AGENTS.md`). New images ship as WebP
with explicit width and height.
