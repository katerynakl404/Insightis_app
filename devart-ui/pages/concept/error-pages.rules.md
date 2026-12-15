# Error pages — locked rules

Source: the stubs Insightis already ships, read off `insightis-frontend` — `shared/containers/
RootErrorPage/` (+ `error-configs.ts`, `classify-error.ts`), `shared/containers/NotFoundPage/`,
`shared/containers/RouteErrorBoundary.tsx`, copy from `public/locales/en/common.json`
(`error_page.*`). Nothing here was invented from scratch; where this departs from the product, the
rule says so. The component is meant for **дизайн DevartUI**, not for Insightis alone (user,
2026-12-14) — the kit's `IK.ErrorPage` is where it lives until it can be moved.

| # | Rule |
|---|---|
| 1 | **The glyph carries the meaning — a number never does.** Every kind of the full-page stub leads with its illustration, whether or not the server sent a code. User, 2026-12-14: «не треба цифру ставити в основу, не всі знають цифри». A numeral-as-hero version was built and dropped the same day. |
| 1a | **The illustration is the halo, 104px — not a small icon in a chip** (user, 2026-12-15, choosing «ілюстрації + копірайт» after the competitors were looked at). None of Metabase, Hex or ThoughtSpot puts a 24px glyph in a 56px disc on a page that is the whole window; all three give the failure a drawing. We draw `IK.AuthIllustration` — the halo the auth flow already uses — with `search-x`, `server-crash` and `wifi-off` added to its glyph set, because the halo is the product's one illustration language and errors do not get a second one. Its accent is info (brand) where nothing is broken and the person can simply move on (404, offline), error (red) where something failed or was refused (403, 500, unknown); the product's amber "attention" has no equivalent in the halo and is not reproduced. |
| 2 | **The code is spent, not displayed** (user, 2026-12-15: «для чого код зазначати в дужках до тайтлу. Я щось не бачила ніколи в дужках саме його»; superseding the parenthetical title tried 2026-12-14, which itself replaced a 12px line the user could not read — «оце маленька взагалі не зрозуміло, як виглядає»). Both earlier forms put the number on the screen without giving it a job. It is printed only where someone would actually say it out loud — to support, about a failure on our side: `server` and `unknown` end their message with "If you contact support, quote error 500." On a 404 or a 403 nothing the person's next move involves the number, so it is not shown at all. |
| 2a | **Buttons are Title Case, headings and messages Sentence case** — README rule 6, which the product's own strings do not follow. "Go Home", "Try Again", "Sign In Again", "Go Back", "Go to New Chat" (a preposition stays lowercase); "Page not found", "Access denied". The product's "Go to home" also loses its stray "to" (user, 2026-12-15). |
| 3 | **The big numeral stays on the in-app 404, and only there** (user, 2026-12-14, answering rule 1's consequence directly). That screen is the product's own and the one people recognise: the app is alive, the sidebar is beside it, and the numeral is a brand moment rather than the only thing on the page. The full-page stub has no sidebar and nothing else on screen, so it must say what happened in words first. The two are deliberately not the same screen. |
| 4 | **Five kinds, the product's own**, with its classification: `not_found` (404) · `auth` (401/403) · `server` (≥500) · `network` (a fetch that never left the browser) · `unknown` (everything else). No kind is added that the product does not have — no Maintenance, no Session expired, no Rate limit — until the product has one. |
| 5 | **`auth` takes `shield-alert`, not the product's sign-in arrow.** The glyph says what happened (you are blocked); the arrow is already on the Sign in again button, which says what to do about it. The one deliberate glyph departure from `error-configs.ts`. |
| 6 | **Two axes on the page, never three.** Error (404 · 403 · 500 · Offline · Unknown) and Surface (Full page · In app). An earlier draft offered three "screens" and mixed where the stub renders with which error it is — the user asked what the three were, and they were not three errors. A smaller surface needs nothing new: one panel or list that failed inside a working page is DevartUI `StatusView`, which `RouteErrorBoundary.tsx` already uses. |
| 7 | **The buttons are the product's, and the primary is drawn last** — the order `error-configs.ts` gives, with `primaryAction` moved to the end. Never more than two. |
| 8 | **The ReviewBar is `size="sm"`**, as on the other pages with more than one switch, so both switches and Light / Dark sit on one line. |
| 9 | **Copy is neutral and formal — friendly, never playful** (user, 2026-12-15: «текст має бути все-таки більш нейтральним, не ігрівим, не дружнім, ну таким дружнім, але більш формальним»). This rules out the register Hex and Metabase use on their own 404s (a pun; «We're a little lost…»): it works on a marketing site, but 403 and 500 catch someone mid-work in a tool they are paid to use. The product's own `error_page.*` strings are kept where they already read that way; a line was rewritten only where it now says what can be DONE about the error, which the product's did not — 403 names the real remedy (a workspace administrator, or a different account), 500 says the failure is recorded and that waiting helps. |
| 9a | **Every message is two sentences, and the same two every time** (user, 2026-12-15: «в тебе description якісь дивні… зазвичай вони трошечки довші, там хоча б в 2 рядка йдуть, і гармонічніше за рахунок цього виглядають»): first the likely cause the person can check themselves, then the fallback for when that was not it. The shape is Elastic EUI's error examples and the National Archives' "error details → suggested next steps"; before it, the messages ran from one stunted line ("This page could not be loaded.") to three. |
| 9b | **Each message is measured, not estimated.** Every one breaks into exactly two lines in the 384px column at 14px DM Sans, with no orphan word on the second line — measured in the browser with the page's own font, not guessed. Changing a word means measuring again. |

## One family

| # | Rule |
|---|---|
| 10 | **The three surfaces are one design, not three** (user, 2026-12-15: «чому вони виглядають по-різному? Чому кнопки різні? Десь кругла кнопка, десь квадратні», «розміри іконок і гліфи різні»). Reproducing the product's three separate implementations gave three looks — a white card against no card, buttons measured at 32/6px, 36/6px and 32px/pill, and a route error drawing StatusView's own glyph where the same `unknown` kind draws triangle-alert. All three were wrong by the same reasoning: the person meets one of these screens at a time and must recognise the others as the same product. |
| 10a | **No card.** The root stub is composed exactly like the in-app 404 — illustration, title, message, buttons, centred on the page surface. A box around one of them is what made them read as two unrelated designs; and none of Metabase, Hex or ThoughtSpot puts its own full-window error in a card either. |
| 10b | **One button.** DevartUI's default size and radius (36px, 6px) everywhere. The route error's retry is a pill by StatusView's default and is brought into line through that component's own `retryButton` prop — `{ rounded: 'md', size: 'md' }` — never by restyling it locally. |
| 10c | **One glyph per kind, at two sizes.** The halo is 104px where the stub is the whole window and 64px for a block inside a working page; the glyph itself does not change with the size. StatusView is given `icon` + `withIconHalo: false` so it draws the kind's own artwork instead of its default. |

## Known, and not yet acted on

**`Typography textStyle="display"` is broken in дизайн DevartUI** (found 2026-12-14, measured in
the browser). `text-display` is a custom utility, so tailwind-merge reads it as a colour rather
than a size, and Typography's own `textColor` — applied even when the caller asks for none —
drops it; the element falls back to the default variant's `text-sm`, so the 404 renders at 14px
instead of `clamp(5.5rem, 8vw, 8.25rem)`. `insightis-kit/ErrorPage/ErrorPage.css` restates the
rung's two tokens until it is fixed, and the call still asks for the rung, so the fix will need no
change here. The product works around the same thing by hard-coding `text-[clamp(…)]` in
`NotFoundPage/index.tsx`. **Not reported into дизайн DevartUI yet.**
