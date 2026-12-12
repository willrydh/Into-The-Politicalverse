# Codex takeover brief — Into The Politicalverse

2026-09-24: Complete signed personal-vote counts now enter rankings, profiles, comparisons, search and sharing before the separate mandate/protocol establishment step. Status stays explicit: counted is not final. This fixes Mark and other fully counted areas previously hidden by the establishment gate. Partial counts remain excluded, and national/county profile standings still require their full final cohort. See [candidate/results operations](docs/operations/candidate-results-2026.md).

2026-09-23: The final-personal-vote importer now reconciles multi-constituency council ballots against official municipal totals, preserving distinct printed lists and positions. Bounded publication-race retries retain index/signature checks. Regional final-count summaries now accept explicit unreported municipality placeholders without inventing turnout. Profiles, rankings, standings, search and sharing are regenerated from the accepted snapshot. Coverage links distinguish final personal votes from ongoing party counts. See [candidate/results operations](docs/operations/candidate-results-2026.md).

2026-09-21: The current map now covers official 2026 counties, municipalities and all physical districts for RD/RF/KF, with party/share/change/turnout controls, signed same-generation district totals and automatic refresh. Historical geometry stays separate. Shared page gutters and panel insets align the public views on phone, tablet and desktop. See [map operations](docs/operations/maps-2026.md).

2026-09-21: Established 2026 Riksdag personal votes now feed candidate profiles, all five leaderboard metrics, standings, search, maps and sharing data. Current official results replace the election-night projection in the forecast view and simulator; the frozen forecast remains available for comparison. Regional and municipal personal results are admitted area by area only after establishment, with visible coverage and automatic guarded publication. See [2026 candidate/results operations](docs/operations/candidate-results-2026.md).

2026-09-14: Post-election result coverage now includes all 311 official RD/RF/KF election areas, signed RD/RF municipal summaries and same-source 2022 comparisons. Home, charts, parties, elections, indicators and the 2026 local-result explorer use counted results; model output remains separate. That release retained candidate histories through 2022; the 21 September release above supersedes this limitation. See [post-election operations](docs/operations/post-election-2026.md).

The homepage now leads with official counted 2026 votes, vote shares and reported mandates from the shared verified live feed. It retains the preliminary national picture while the separate final count starts, then switches when that count covers all districts. A final label additionally requires the published protocol and all 349 reported seats. See `docs/operations/home-results.md`. Until establishment, the forecast terminal, election-night model and default simulator use the same `nowcast.estimate` generation. Established results now supersede that current model. Seat totals and coalition sums use the published V2 rows; majority probabilities use its exact simulations and denominator. No pre-election probabilities fill gaps. The forecast terminal retains the frozen pre-election UI in an explicitly collapsed archive; its JSON endpoint declares the archive role and live replacement. The collector additionally exports its exact rounded constituency seat inputs, checked against the central projection before the simulator accepts them. A user-edited scenario pins that source generation until reset; the untouched simulator follows live updates. See `docs/operations/current-projection.md`.


The live collector revalidates caches and performs bounded index/archive consistency reads during source publication. A matching official checksum is still mandatory, followed by signature and arithmetic verification. See `docs/operations/election-night-2026.md`.


The first signed production archive exposed explicit null vote distributions in unreported constituencies and districts. Both adapters now accept them only alongside zero reported districts/votes (and no seat allocation), preserve null turnout and reported=false, and reconcile all totals. Regression fixtures preserve the signed 20:49:49 source with eight counted districts. Signature, checksum, election-identity and model-support gates remain intact.


SVT Valu 2026 is displayed as a separate, reviewed national POLL snapshot on the election-night page, with source percentages, sample context and actual retrieval time. Its structured source resolves conflicting MP values in the live report. Source votes/seats and the future-dated widget timestamp are not imported as election results or freshness. It does not change the live collector, frozen forecast or nowcast. See [source review and update procedure](docs/data-sources/svt-valu-2026.md).


A readable official index with no first result remains in waiting state after polls close. The closing time is not a promised publication time. Missing/unreachable indexes after closing and disappearance of previously published archives still fail and retain verified data.


The election-night header uses a responsive broadcast ident with the original crown, slow CSS motion and a countdown to the actual 20:00 Swedish polling-station closing time. Verified counted districts replace the countdown when available; delayed data keeps an explicit warning. Animation is local, pauses offscreen and honors the operating-system motion preference without a site control. Data collection and model calculations are unchanged.

The election-night model includes owner-requested, explicitly unvalidated bloc-majority simulations. V2 includes historical joint errors, geographic residuals, model disagreement and turnout stress. Victory means 175 seats, not government formation. See [method and assumptions](docs/methodology/election-nowcast-v2.md).

Election-night projection v2, 13 September: regularized district regression, partially pooled geography and municipality-held-out model selection replace a uniform national swing when supported by reported data. Support gates can release predictions before 5% coverage, requiring effective sample size and bounded extrapolation. Evaluation compares both estimators on 4,631 physical district comparisons for 2018 and 4,162 for 2022, with twelve synthetic orders per election. It retains regressions and separate final-count errors. These are development tests, not actual reporting-time replays or probability calibration. Official counts and the frozen pre-election reference remain independent. See [method, evaluation and prospective audit](docs/methodology/election-nowcast-v2.md).

Election-day repair, 13 September: the live index accepts the authority’s exact standalone empty-file checksum marker as no published archives, while retaining all timing, signature and arithmetic checks. The live workflow runs sequential five-minute checks in bounded four-hour jobs during 13–30 September and explicitly dispatches a successor using fresh `main` code. This avoids relying on a delayed schedule event for each update. Single-run audits and a one-minute handoff audit are available. The static fallback and preparation sources were refreshed; the pre-election forecast reference remains frozen. See `docs/operations/election-night-2026.md`.

The homepage retains its crown, compact freshness strip and inward-facing mandate board. Its hero presents the official count status, district coverage, valid votes and turnout in reported districts. A sortable vote/share/seat table follows, with accessible party logos on narrow screens. The model and frozen forecast comparison remain available through separate links.

A shared light/dark palette is available from the header. The initial mode follows the system; an explicit choice persists across reloads and languages. Party colors and official logos retain their original identity.

The central mandate comparison faces inward: align the left bloc to its right edge and the right bloc to its left edge, including party logos, seat totals and captions. The majority marker remains centered at every breakpoint.

Analytics follow-up, 9 September 2026: authenticated production APIs and D1 confirmed zero recorded visits/events: the public collector was never shipped. Worker version `44a9c9b5-dc63-4bc0-bfff-83c0ba51ea50` now reports unverified empty collection/last received signal, clears stale realtime rows on errors, and prevents late performance samples moving or reactivating a departed visit. Its authenticated production checks passed, with all five public resource checks HTTP 200. Source PR #54 is merged. Frontend PR #55 was subsequently merged and deployed at `27baf3c`. A real consented browser visit verified two pageviews, the start-to-rankings transition, dimensions, filter events, withdrawal and admin exclusion; its exact test visit was removed afterward.

The owner approved the public privacy contact on 9 September. This release wires the consented first-party collector into both languages and the global 404, adds privacy/settings routes, and includes ten isolated browser-lifecycle tests. It records visits, route transitions, coarse devices/screens, feature use and field performance after explicit permission. Withdrawal stops pending collection, including across tabs; blocked browser storage has a document-only fallback. The integrated checks and mobile Swedish/English preference checks passed. The public frontend was verified through realtime/report/D1 after deployment. Historical uncaptured traffic is unavailable. Google Analytics 4 and DNS-verified Search Console were configured on 12 December 2026. The new Google-labelled approval uses pv-statistics-v2; the previous first-party-only approval does not start Google. See docs/operations/insights.md for the property, stream, release checks and data limits.

The owner requested a single initial-notice button, “Godkänn” / “Accept”, on 9 September. Its click is the active approval; browsing alone never starts collection. The short notice explains that Politicalverse is free and statistics helps continued development. On 11 September, the owner requested removal of “Statistikval” and its function. The shared settings control, reopening event, preferences state and both footer/privacy entry points are removed. The initial approval notice and existing saved choices remain unchanged.

## Mission

Owner decision, 9 September 2026: Politicalverse is provided free to everyone, forever, by William Rydh. Reuse of material, data, text, images or insights requires attribution to Politicalverse, with a relevant-page link appreciated. This supersedes the earlier paid-Pro/paywall roadmap. `/press/` and `/en/press/` provide product/audience information, sources, actual update behavior, attribution examples and original logo downloads, plus the exact PocketPolitics welcome referral. The footer, breadcrumbs, search, metadata and sitemap include the new destination. See `docs/operations/press-page.md`.

Continue **Into The Politicalverse** as a production-quality quantitative election intelligence platform. Sweden and the 2026 Riksdag election are the first live cycle. `README.md` remains the canonical product specification.

The product is public, source-traceable and data-first: official results, geography, historical patterns, reproducible indicators, deterministic scenarios and a clearly separated probabilistic forecast. It is not a betting service, news site, party recommendation engine or official government service.

## Implementation checkpoint — 2026-09-06

Public repository: `willrydh/Into-The-Politicalverse`

Canonical/public branch: `main`

Scoped development branches: `codex/*`

Public target: `https://politicalverse.se/`, GitHub Pages origin with a dedicated Cloudflare DNS zone. See `docs/operations/loopia-domain-launch.md` for the reusable launch procedure and `docs/launch/release-2026-09-08.md` for this cutover's evidence and remaining checks.

After the 9 September DNS incident, `domain-health.yml` independently checks public DNSSEC, the expected nameserver pair, system DNS, ordinary HTTPS identity and exact redirects on a fifteen-minute schedule and after both Pages deployment paths. Preserve its read-only scope and bounded retries. Do not equate a direct origin check or HTTP 200 parking response with working public access. See `docs/operations/domain-health.md` and `docs/operations/dns-migration-2026-09-09.md`.

Candidate profile links now have a separate public sharing Worker for crawler metadata and 1200 × 630 PNGs. Every Pages candidate prebuild regenerates compact sharing shards and per-profile content revisions; accepted future election years and count corrections refresh images without hardcoded year changes in the Worker. Existing profile selection/layout is preserved. Complete verified 2026 counts carry counted/final status; staged data and incomplete counts remain excluded. Cards also include up to five distinct profile leaderboard placements for the selected standings year, prioritizing national results and then the strongest relevant placements. Two columns use regular-weight metric labels, with exact/high ranks leading and broader top-100 mentions on the right. Compact labels identify each election, geography and party cohort. Standings refresh when the full source cohort changes. See `docs/operations/candidate-sharing.md` for cache semantics, tests and explicit Worker deployment.

Candidate-profile result tables default to descending election year on mobile and desktop, and reset to that order when the person, election type or area changes. History charts retain chronological order.

Public hero backgrounds share the original transparent crown with slow CSS-only movement on desktop and mobile. The crown stays behind content and respects the system reduced-motion preference, with no additional site control. Header scrolling is unchanged.

Candidate-resource requests include the normalization method in their URL and revalidate the HTTP cache. Preserve this when changing candidate schemas: an existing browser may otherwise combine a newly deployed UI with an older cached JSON file and fail validation.

The original public foundation remains intact:

- Next.js 16 + TypeScript application and responsive Riksdag-inspired visual system;
- official final national Riksdag history for 2002–2022;
- verified Valmyndigheten national, constituency and municipality ingestion;
- all 29 constituencies, 290 municipalities and 6,578 2022 electoral districts;
- checksum-pinned 2018 municipality comparison and 2018–2022 map swing;
- official local party identities and recorded asset provenance;
- Party Explorer, charts, maps, elections and four deterministic indicators;
- independent Swedish mandate engine using the official 2026 fixed-seat structure;
- exact fixed, adjustment and total mandate backtests for 2018 and 2022;
- static read-only data endpoints, CI and GitHub Pages deployment;
- fail-closed local runtime isolation at `127.0.0.1:4317`.

The prediction layer adds:

- the tracked CC0 SwedishPolls bank with immutable upstream commit, row count, cutoff, SHA-256 and normalized-output checksum;
- exact recent primary cross-checks against Novus, Verian/SVT, SCB, Demoskop and Indikator;
- a frozen `pv-election-forecast` `1.0.0-beta.1` model;
- vote and mandate distributions, threshold/largest-party questions and named coalition mandate arithmetic;
- 10,000 deterministic antithetic heavy-tail simulations through the exact 29-constituency seat engine;
- explicit calibration, holdout, uncertainty and seeded-tie diagnostics;
- sourced government-formation `DECLARED`/`CONTEXT` separate from `MODEL` output;
- a scheduled six-hour fail-closed source refresh that commits only accepted data to `main`, then builds and deploys that exact accepted commit through GitHub Pages.

## September maintenance

Paired leaderboard year columns put the selected election before its four-year baseline on desktop and mobile (2022, 2018). Votes and ballot positions stay together, and the selected result retains its emphasis. Default selection/archive years follow `CANDIDATE_YEARS`, ready for a verified new history year.

Candidate profiles include a scoped PocketPolitics referral after their vote history. Its single primary link opens exactly `https://pocketpolitics.io/welcome`. Preserve explicit demo coverage, subscription disclosure, Swedish destination-language context in English and accessible new-tab labels. Consented referral measurement is prepared separately and remains unpublished. Do not construct unverified individual profile links. See `docs/operations/pocketpolitics-referral.md`.

Shared `useTableSort` / `SortHeaders` sort semantic source values before row limits and pagination. Null/zero distinctions and earned leaderboard ranks must remain intact. Hidden mobile table headers have equivalent native sort selectors. `ProfileDownload` exports only the current profile; it does not navigate to a multi-person JSON shard.

Missing vote comparisons use a dash in rankings, profile histories and map tables. The exact reason remains accessible; a concise visible footnote explains unavailable comparisons outside the numeric columns, after pagination alongside the other leaderboard notes. Numeric changes, sorting and null/zero distinctions remain unchanged.

Header labels and arrows inherit their column's alignment while preserving the full button target. Leaderboards scope sorting and pagination to the metric, election year/type, county, area, party, minimum and search; a changed selection discards manual sorting and returns to the first page in earned-rank order.

The owner rejected the extra visual weight introduced with ballot positions. Preserve the original desktop leaderboard columns; the positions are compact secondary disclosures under existing vote counts, always one line with ellipsis if necessary. Do not display extra ballot-count text such as "2 valsedlar" in collapsed rows. Adding information must not become an unsolicited redesign.

Mobile leaderboards (≤600px) now group each candidate’s name, area and party, pair the two election years with their compact ballot-position disclosures, and highlight the selected comparison. Share gain uses percentage points; it must not be replaced by percentage vote change. All six filter controls remain permanently visible on mobile and desktop; never collapse the primary controls. Explanations can open on demand. Desktop tables retain their prior layout and sorting. Source values, ranking rules and pagination are unchanged.

Candidate source version `candidate-history-1.0.2` retains printed ballot positions alongside vote counts. Historical XML uses `VALSEDEL/PERSONVAL@KANDIDAT`, not its vote-sorted `ORDNING`; 2022 uses the combined workbook's `Listnummer` and `Ordning`. Municipal/regional aggregation unions distinct list-number/position pairs without choosing a best position. Both comparison years include this metadata, visible in leaderboard rows and profile histories. Jonas Attenius in Göteborg KF verifies 2014: position 10 / 183 votes, 2018: position 4 / 545 votes, 2022: position 1 / 3,720 votes. All existing observations and identity metadata were checked unchanged. The data does not estimate the causal effect of list placement.

Election transition preparation adds an immutable pre-election reference, a dormant national forecast-versus-result table and a separate, signature-verified 2026 Riksdag personal-vote intake. Poll refresh stops at the start of election day; the reference follows accepted forecasts until that boundary and refuses retrospective creation. Keep `data:forecast:reference` in the refresh workflow and its file in accepted-data commits. Final-count collection continues daily October–December; new historical geography and identity links still require review. See [election transition](docs/operations/election-transition-2026.md).


Compact sharing previews use the original square 1024px crown as their sole Open Graph image. Safari cropped the previous wide card to its wordmark; the already-correct Apple/home-screen icon did not control that image preview. Keep the wide localized cards specific to Twitter metadata and verify actual square crops when changing branding. See `docs/brand/README.md`.

The supplied crown with a Nordic cross replaces the old PV mark through `SiteBrand`, including mobile and the 404. Preserve the live-text serif name, original SVG/PNG geometry, readable dark-theme colors and neutral focus styling. Shared `brandMetadata` covers both languages' sharing images, favicons and Apple icons; both static web manifests use the Pages base path and original standard/maskable icons. Assets are versioned under `public/brand/crown-2026/`; see [project branding](docs/brand/README.md) before replacing or regenerating them.

Global focus styles use neutral gray in both themes. Text-entry fields and simulator number groups use an inset underline without a colored outer frame. Keep keyboard focus visible and warning accents separate from the focus palette.

Party identity now depends on context: `PartyMark` remains on dedicated cards, leader headers, selectors and result rows. `PartyText` renders ordinary text with annotated abbreviations; it never embeds logos in sentences. `PartyGroup` defaults to text, with explicit logos for mandate/cabinet identity panels. Dense SVG labels and inline candidate changes use abbreviations. Translate complete sentences before annotating party tokens, preserve historical FP/names, and keep personal names, machine keys, native selects and source payloads out of substitution. The eight pinned official assets are unchanged; other/local parties remain text. See `docs/data-sources/party-assets.md`.

Candidate history 1.0.1 corrects MP/KD to the official codes `0055`/`0068` across all four elections. The former mapping put 2022 records into Other and could display false party changes. Originals, counts, denominators and identity links are unchanged; normalized output hashes are renewed with the old hashes retained in the manifest. Preserve the new source-code checks in the importer, build and public-payload validation.

Universal search uses a build-time static `/api/search/index.json` index and a lightweight global header link/shortcut. The search page loads the index on demand and supports bilingual content, accent-insensitive words, filters, pagination, explicit spelling suggestions and failure/retry. Imported candidate identities are grouped across constituencies without summing or relabelling their votes. Exact destination query parameters are preserved across language/history changes; geographic/party/constituency changes clear the candidate scope. SCB locality names use the reviewed 2023 workbook revised 24 November 2025, with all 2,144 municipality relations; they never imply locality-level election totals. See `docs/data-sources/universal-search.md`.

The historical election archive now leads with year-specific bloc mandates and the government following each election; largest-party vote share is a separate official metric. `data/context/election-outcomes.json` records reviewed official party seats and sourced government context. `lib/elections/outcomes.ts` validates non-overlapping 349-seat coverage and sums groups/cabinets independently against the 175-seat threshold. Preserve the 2018 election groups and January 2019 government, SD outside the 2010–2018 Alliance and outside the 2022 cabinet, and the 2002 pre-Alliance label. Sources, version and tests are documented in `docs/methodology/election-outcomes-v1.md`; 2018/2022 mandate inputs are cross-checked by `data:verify`.

The owner-supplied CodePen direction slide hides the header on downward movement and restores it on upward movement with the same 0.3-second transition. On desktop, branding scrolls away naturally and only navigation plus breadcrumbs return. On mobile, the original logo/language/theme/Menu toolbar returns, while breadcrumbs stay in normal page flow near the top. There is one moving surface per breakpoint, with no spacer or margin compensation. Safe-area padding, keyboard/menu access and reduced motion remain. See [header motion](docs/operations/header-motion.md); native iPhone acceptance remains separate from browser QA.

`siteViewport` enables `viewport-fit=cover` in both language roots and the exported 404. Shared Apple metadata uses `black-translucent`; top safe-area padding belongs to the scrolling header. There is no body top inset, permanent fixed/sticky header while reading, fixed tint/blur overlay or header shadow. The owner's iPhone screenshot supersedes prior browser-only claims. Browser checks do not prove native iPhone rendering; see `docs/brand/README.md`.

The local explorer release expands `/maps/` and `/en/maps/` to county → municipality → electoral district. Four official elections (2010, 2014, 2018, 2022) cover 21 counties and 290 municipalities; 6,264 physical 2022 district geometries have 4,162 verified 2018 histories. Keep the 2,100 changed districts and two shared-baseline cases unavailable instead of inventing swing. Four blank workbook district names are filled from the exact-code official 2022 GIS source and recorded in the local manifest.

Collection votes, including late overseas votes, contribute once to municipality/county/national totals. They are grouped per municipality, have no map polygons or separate electorate, and are not exclusively overseas votes. Personal-vote tables contain 1,457,836 final 2022 RD votes, aggregated across ballot lists within candidate/party/constituency. They always name the whole Riksdag constituency; the source does not expose municipal/district personal-vote counts. Preserve actual minor-party denominators, rather than using the aggregated OTHER category for candidate shares. See `docs/data-sources/local-election-geography.md`.

Personal-vote navigation exposes every constituency in the selected county, even inside a municipality or district. Multi-constituency counties have visible buttons as well as the selector; Borås defaults to the southern constituency but also offers Göteborg, west, north and east. The interface states the municipality's own constituency and that selecting another only changes personal votes. Geographic navigation clears that override; party/year changes, reloads, browser history and language switching preserve it. National view retains all 29 options.

Local JSON endpoints end in `.json` for GitHub Pages. Detail payloads are loaded on demand, validate sums against the municipal index, and cannot show stale data under a newly selected place. URL parameters and browser back/forward retain selection, including language changes. Import commands: `data:import:local` and `data:import:personal`. Source/output checksums and all new geography/personal-vote invariants are part of `data:verify`. This release is historical Riksdag geography, separate from municipal council elections and the 2026 live feed.

The bilingual election-night release adds Swedish default routes and `/en/` equivalents, including all interactive tool copy. Keep source identifiers and statistical data language-independent. Server pages call `localizeNode` before serialization; interactive components use `LocaleProvider` and `Localize`. Do not rely on a client wrapper to traverse deferred server-component children after hydration.

Official live data is independent of the forecast: signed preliminary and final-count adapters, early-voting CSV, reviewed preparation files, and a dedicated `live-data` branch. Both official rehearsals verify, but actual production results are still unpublished before election day. See `docs/operations/election-night-2026.md` and `docs/methodology/election-night-v1.md`. Never merge the orphan data branch into `main` or replace historical 2022 geography with 2026 boundaries. The static `live-baseline.json` endpoint is a build-time fallback; the raw `live-data/election-2026.json` URL is the live feed.

The fixed 19 August historical poll counts were blocking valid refreshes. Tests and `data:verify` now validate the frozen year/role split plus date-matched counts and houses, with a regression across 19 August and 4 September. Do not reintroduce counts tied to a single snapshot.

`lib/forecast/source-corrections.ts` holds reviewed primary-source publication-date corrections. Adapter version and correction provenance are included in the public forecast and snapshot identity; unchanged upstream bytes must still regenerate when this policy changes. Novus's September date is corrected from 1 to 2 September without modifying source bytes. The 180/28 model remains frozen.

The home and forecast pages display data age in the browser, warn after seven days, and label post-election snapshots as archived. The government context was reviewed on 6 September, with a current KD rejection of Andersson and clearer C conditions. Official 2018/2022 sources and the 2026 fixed-seat workbook were re-fetched and matched their saved checksums. See `docs/data-sources/source-review-2026-09-06.md`.

## Classification contract

Never present an unexplained number or claim. Use these labels deliberately:

- `OFFICIAL` — authoritative source observations, primarily Valmyndigheten or SCB;
- `POLL` — an opinion-survey observation;
- `DERIVED` — deterministic Politicalverse calculation from identified inputs;
- `MODEL` — estimate, probability, interval, forecast or scenario;
- `DECLARED` — dated public position attributed to a party or leader;
- `CONTEXT` — constitutional rule or sourced explanatory background.

`POLL` is not `OFFICIAL`. `DECLARED` is not a prediction. `CONTEXT` is not a probability. Coalition mandate probability is not government-formation probability.

## Forecast v1 beta contract

Do not silently change these choices:

- 180-day eligible-poll window;
- 28-day exponential half-life;
- fieldwork-midpoint recency, falling back to publication date for approximate/missing fieldwork;
- publication date at or before each cutoff, preventing historical lookahead;
- sample weighting and 0.85 approximate-fieldwork multiplier;
- maximum 25% weight for one polling house when mathematically feasible;
- 2010, 2014 and 2018 for configuration calibration;
- 2022 as the locked holdout, not used to select 180/28;
- exclusion of 2002/2006 from the modern eight-party model instead of imputing missing SD as zero;
- eight parties plus `OTHER` as the nine-category uncertainty system;
- shrunk residual covariance, leave-one-election-out interval scaling and Student-t heavy tails;
- 10,000 antithetic runs with a committed seed;
- exact 29-constituency mandate calculation using the official 2026 fixed-seat structure and disclosed 2022 geographic-pattern assumption;
- seeded, reproducible lottningar for exact quotient ties in forecast runs, with occurrence count/rate exposed.

The base seat engine can retain stable-order fallback when no `tieSeed` is supplied so historical backtests remain deterministic. Forecast generation always supplies a seed. Changing any model item requires a new model/method version, regenerated data, tests and synchronized methodology documentation. See `docs/methodology/forecast-v1.md`.

## Poll-data contract

The accepted source snapshot is:

- `data/raw/polls/SwedishPolls.csv`;
- `data/raw/polls/source-manifest.json`;
- normalized output `data/normalized/election-forecast-2026.json`.

`npm run data:polls:update` must fail closed. It discovers the latest `Data/Polls.csv` commit on SwedishPolls `master`, fetches the immutable commit and current master copy, validates them before generation, and replaces the three tracked artifacts only through same-directory temporary files and atomic renames. Validation includes:

- exact header/schema;
- non-shrinking row count;
- non-regressing publication and commit dates;
- complete latest and recent modern polls;
- duplicate, strict calendar-date, Swedish present-day/election-day, sample-size, party-range and total checks;
- the manifest's primary cross-checks;
- raw and normalized SHA-256 values;
- a successful full forecast generation.

On any failure, the last-known-good files remain. After election day the updater retains the final pre-election snapshot without contacting upstream; forecast generation also rejects post-election cutoffs independently. The scheduled workflow runs `data:verify` and the complete repository check before it may commit. A `GITHUB_TOKEN` push does not trigger the separate Pages workflow, so a changed run checks out its emitted commit SHA, repeats the Pages verification/build gates and deploys that artifact itself. It does not deploy unchanged runs and refuses deployment if `main` has advanced beyond the accepted SHA. No personal token is required, and no poll refresh may update government context automatically. See `docs/data-sources/opinion-polls.md`.

## Government-formation boundary

The machine-readable context registry is `data/context/government-formation-2026.json`. Every time-sensitive statement needs an attributable URL, publication/effective date where available and `checkedAt`.

Swedish negative parliamentarism means 175 no votes reject a prime-minister proposal; 175 yes votes are not required. The prime minister appoints ministers after the parliamentary process. Politicalverse v1 therefore publishes no person, future-minister, cabinet-post or party-leader-replacement odds. Exact coalition sums can be modeled; negotiated government composition cannot be inferred from them.

See `docs/data-sources/government-formation-2026.md`.

## Other data invariants

- Valmyndigheten is the primary authority for official Swedish election data.
- SCB PxWeb is the primary authority for aggregate demographic and socioeconomic context.
- The intentionally untracked Valmyndigheten workbook is regenerated with `npm run data:import`.
- Preserve official source URLs, dates, expected totals and checksums in the Valmyndigheten manifests.
- Never combine 2022 election results with silently substituted 2026 geography.
- Keep the canonical party registry in `lib/parties.ts`; source-name mappings belong in adapters.
- Do not replace local party artwork without updating `docs/data-sources/party-assets.md` and hashes.
- Version indicators and keep `docs/methodology/indicators-v1.md` synchronized.
- Version simulator rules and keep `docs/methodology/simulator-v1.md` synchronized.
- Source adapters, canonical models, calculation engines and UI remain separate.

## Local and release isolation

Run the development server only with:

```bash
npm run dev
```

The preflight permits only `main`, the legacy `agent/foundation` branch and scoped `codex/*` branches in this exact repository/remote. It also requires repository root, fixed `127.0.0.1:4317`, a free port and no local tunnel/service route to that port.

Never modify other repositories, radio files/services, launchd jobs, tunnels or unrelated domains while working on Politicalverse. The owner explicitly authorized Loopia/Cloudflare migration for `politicalverse.se`; static delivery remains this repository's GitHub Pages workflow. The private insights Worker serves only `/admin*` and `/insights/*`, with its own EU D1 database and encrypted secrets. The independent public sharing Worker owns `/people*`, `/en/people*` and `/share/candidate/*` and has no private bindings. Its integration tests use the same fixed loopback port with ephemeral data and no concurrent Next server. Browser QA uses a new temporary tab at the fixed loopback URL or a Politicalverse public URL. See `docs/operations/insights.md` for authentication, consent, metric definitions and deployment.

## Verification

Before handoff or publication:

```bash
npm run data:verify
npm run check
npm run build:pages
```

For an accepted source refresh:

```bash
npm run data:polls:update
npm run data:verify
npm run check
```

Report `implemented`, `tested`, `pushed`, `published` and `live-verified` separately. A local build is not a public release.

## Next priorities

1. Keep the forecast source, scheduled refresh and Pages gates healthy; quarantine unexpected upstream changes.
2. Preserve dated forecast snapshots so movements and final scoring can be audited without rewriting history.
3. Add official 2026 Valmyndigheten adapters as sources become available, preserving preliminary and final states.
4. Score forecast questions and vote/mandate distributions against the final official result.
5. Expand parameterized charts, municipal intelligence and SCB context with explicit provenance.
6. Add new prediction categories only when inputs, resolution, uncertainty and backtest are defensible.
7. Preserve free public and professional access permanently; optional saved workspaces must not introduce a paywall or gate public analysis.

Do not rewrite the existing architecture without a demonstrated defect. This file is the operational brief; when behavior changes, update it and `README.md` deliberately.

- Mobile navigation (≤980px) uses one compact header with language, segmented theme toggle and a Menu disclosure. The vertical menu keeps the active page visible, scrolls independently on short screens, closes on navigation/outside click/Escape, and pins the scroll-aware header while open. Desktop navigation and localized breadcrumbs remain available.

- Candidate history and leaderboards: `/people/` and `/rankings/` (also `/en/`) use the complete official regular-election personal-vote archives for RD/RF/KF 2010–2022. The map supports personal votes for every imported year and party vote-count arrows for the selected election. Search covers all imported candidate profiles.
- Run `npm run data:import:candidates` to reproduce pinned compressed snapshots; `npm run data:build:candidates` creates static profile shards, rankings, map payloads and compact search data automatically before dev/build. Keep original regular elections followed by re-runs marked and excluded from comparisons. See `docs/data-sources/candidate-history.md` and `docs/methodology/candidate-history-v1.md` for source hashes, cautious identity links, geography rules and null/zero handling. Candidate numbers are never lifetime IDs; party candidacies are not membership dates. Forecast and live-feed parameters remain independent.


### Candidate leaderboards and profile standings — 8 September 2026

Most personal votes is the default leaderboard. The Riksdag total-vote view groups distinct constituency observations by candidate and actual party within the selection, with expandable source counts; comparisons remain constituency-scoped. The explicit “Stöd längre ned” view ranks candidates with >=100 personal votes and every reported printed list position >=4 by their share of the party’s votes. It does not estimate a causal list-position effect. Candidate profiles expose linked top-100 standings by election year, scope and all-parties/own-party cohort, generated with the same ranking function. Compact large percentage labels retain exact accessible values. See `docs/methodology/candidate-history-v1.md` for method `candidate-leaderboards-1.1.0` and limitations.
