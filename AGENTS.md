<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Into The Politicalverse — Agent Instructions

Read `README.md` and `CODEX_HANDOFF.md` before making material changes.

## Mission
Build a production-quality quantitative election intelligence platform, initially for Sweden and the 2026 general election cycle.

## Immediate execution order
1. Make the current branch install, typecheck, build and lint cleanly.
2. Keep polling refresh, forecast generation, source checksums and the last-known-good quarantine green.
3. Improve forecast explanation and calibration only with versioned methodology and backtests.
4. Add official 2026 Valmyndigheten adapters when the relevant live-cycle sources appear; preserve preliminary and final states separately.
5. Expand parameterized charts, geography and SCB context without coupling them to polling or UI source formats.
6. Preserve the owner's permanent free-access promise. Optional accounts may support saved work but must not gate public analysis.

## Hard rules
- Never present invented/demo values as real election data.
- Every quantitative output must be clearly classifiable as OFFICIAL, POLL, DERIVED or MODEL. Sourced political material must be DECLARED or CONTEXT.
- Valmyndigheten is the primary authority for official Swedish election data.
- SCB PxWeb is the initial authority for aggregate socioeconomic/demographic context.
- Preserve source provenance and freshness metadata.
- Keep source adapters separate from canonical domain models and UI.
- Derived metrics must be deterministic, versioned, documented and tested.
- Forecasts/models must be separated from official facts and must expose uncertainty/method/version.
- Do not publish person, minister, cabinet-post or party-leader odds without a separately sourced, backtested and documented model.
- Do not require an account for public browsing. Politicalverse is free for everyone, forever, provided by William Rydh; do not introduce a paid tier or paywall.
- Reuse of site material, data, text, images or insights requires credit to Politicalverse, with a relevant-page link appreciated. Preserve original source attribution and terms. Keep the bilingual press page synchronized with actual sources and update behavior; do not imply that available but unconnected sources are in use. See `docs/operations/press-page.md`.
- Use official local party logos on dedicated identity surfaces: party cards, leader headers, selectors and result rows. Preserve asset provenance.
- Project branding uses the owner-supplied crown, separate from party identities. Keep header/footer, both languages, sharing metadata, favicons and home-screen manifests synchronized with the versioned originals in `docs/brand/README.md`.
- Use names or abbreviations in prose, sentence headings, dense chart labels and inline candidate changes. Shared party groups default to text; opt into logos only for dedicated identity panels. Other/local parties remain text. Keep full accessible names and native select labels; never substitute party tokens inside personal names or machine values. See `docs/data-sources/party-assets.md`.
- All major UI must work on phone, tablet, laptop and wide desktop. Use the shared `--page`, `--page-inset`, `--page-gutter` and `--panel-pad` spacing tokens for public page surfaces rather than new per-view margins.
- Do not rely on hover for essential interactions.
- Stay politically neutral and apply identical data rules to all parties.
- Do not rewrite sound existing architecture without a concrete reason.

## Delivery behavior
Work autonomously on routine engineering decisions. Inspect existing code first, then implement. Validate each meaningful milestone with the relevant install/build/typecheck/lint/tests before claiming completion. Keep documentation and methodology synchronized with behavior.

Canonical product specification: `README.md`
Detailed takeover plan: `CODEX_HANDOFF.md`
Canonical/public branch: `main`
Scoped feature branches: `codex/*`

## Current implementation rules

- Multi-constituency council personal votes must reconcile the distinct constituency ballot counts to the council’s own party and candidate totals. Deduplicate printed list metadata, never votes across different constituencies. Keep the publication-race retries bounded and all validation ahead of tracked writes.
- The 2026 history year uses signed, established area results with complete counting, protocol and mandates. Preserve old profile URLs, conservative identity links, per-election coverage and whole-cohort ranking gates. New regional/municipal results are admitted automatically only after those checks. See `docs/operations/candidate-results-2026.md`.
- Once the Riksdag result is established, current projection probabilities are retired. Forecast/current-result views use the final count; simulator input must independently reproduce every official fixed/adjustment/total mandate. Keep the frozen pre-election forecast for retrospective scoring.

- Post-election comparisons use previous counts from the same signed 2026 result archive, keyed by party and declared comparable area. Preserve missing party baselines as null, exact vote-derived shares and separately reported seats. Keep 2026 first with compact 2022 counts/share-point/seat changes below, and explanations below tables. See `docs/operations/post-election-2026.md`.

- The homepage leads with official counted 2026 votes, shares and reported mandates from the shared live feed. Keep its preliminary national picture until the separate final count covers all districts; mark the result established only with full coverage, all 349 reported seats and the official protocol. Never add the two counting stages or substitute model seats. On source failure retain verified counts with a delay warning. See `docs/operations/home-results.md`.
- Before establishment, the current national model is the election-night V2 projection. Forecasts, the election-night model and the simulator must share the same validated live-feed generation and pause on unavailable data. Never backfill current odds/seats with the frozen pre-election model. Keep that model as an explicit archive/reference for honest retrospective comparison. The default simulator must reproduce the exported V2 constituency inputs exactly, not redistribute its national shares using 2022 geography. User scenarios pin their starting generation until reset. See `docs/operations/current-projection.md`.

- Candidate-profile result tables default to descending election year on mobile and desktop, and reset to that order when the person, election type or area changes. History charts retain chronological order.
- All public hero surfaces use the original transparent crown as a subtle, slowly animated CSS background. Keep it locally clipped behind content, transform-only, and independent of sticky-header scrolling. Honor the existing operating-system reduced-motion preference; do not add a site control.

- Keep the central mandate comparison facing inward: both blocs' logos, seat totals and captions align toward the middle majority marker on all screen sizes. On desktop, four larger logos sit on the same row as each bloc's seat total, with the total nearest the majority marker. Preserve the compact mobile layout.
- The homepage mandate bar and legend show parties with reported seats, never the full registry of zero-seat parties. Before mandates are available, the eight parliamentary parties may retain unknown values. Full vote tables remain separately expandable.
- Candidate sharing metadata and PNGs use the same profile selection and verified history as the page, including explicit counted/final status. Preserve source/content revisions, dynamic election years, scope, null/zero distinctions and cache invalidation on new elections or corrected counts. Complete signed personal counts may enter history before establishment, with an explicit counted label on rankings, profiles and sharing. Incomplete counts and staged data stay excluded; never relabel counted data as final. See `docs/operations/candidate-sharing.md`.
- Candidate sharing cards show at most five distinct profile placements, with national cohorts first and compact labels such as “Svenska moderater”. Deduplicate repeated RD total-vote cohort ranks, but preserve the result area for changes/shares. Use two light-weight text columns, with exact/high placements first and broader top-100 mentions on the right. Keep profile label tiers, source scope and competition ties. Include full source and leaderboard-method versions in image cache identity; another candidate’s corrected result can change this person’s rank. Never mix source generations or infer a rank from only the person’s own votes.
- Profile standings must use the same full-cohort leaderboard function before top-100 clipping. Preserve the method/source versions, geography, party filter, year, competition ties and exact drilldown URLs. Total RD votes sum distinct constituencies per person and actual party; shares/changes remain constituency-scoped. Down-ballot support is an explicitly labelled subset (>=100 votes, all reported list positions >=4), never a causal performance score.
- Sort table rows using explicit source values before pagination or top-N limits. Keep unavailable values last in both directions, stable ties and original leaderboard ranks. Preserve chart chronology, accessible column buttons, localized sort labels and the mobile equivalents for card layouts.
- Missing vote comparisons use a dash in cells, with the specific reason in its accessible label and a concise visible footnote below affected tables. On leaderboards, keep it after pagination alongside the existing footnotes. Never repeat explanatory sentences inside narrow numeric columns; preserve numeric deltas and null/zero distinctions.
- Align sortable headings with their column contents. Reset leaderboard column sorting and pagination whenever its metric, filters or candidate search change; never retain an earlier manual sort when returning to a previous selection.
- Paired leaderboard year columns show the selected/latest election first, then its four-year baseline, on desktop and mobile. Move the associated vote count and ballot positions together; keep the selected year emphasized. The default year and archive range follow the enabled verified history years.
- Adding data is not authorization to redesign the leaderboard. Preserve its original desktop columns and density. The owner explicitly requested a mobile redesign on 8 September: permanently visible filter controls, optional explanations, paired election-year votes/list positions, and the selected comparison prominently displayed. Keep mobile name, geography and party together; share-point rankings must emphasize share points, not percentage vote change. Ballot positions are compact secondary text under existing vote counts, always on one line with ellipsis when needed. Do not show counts such as "2 valsedlar" in the collapsed row; full list details expand on demand.
- Preserve official printed ballot positions for each result and its prior-election comparison. Historical XML `KANDIDAT` is the printed position; its `ORDNING` is vote ordering. Retain all distinct list-number/position pairs in administrative aggregates, display multiple positions explicitly, and never substitute leaderboard/seat rank or an average/best position. Keep the explanatory distinction between an observed change and a causal effect of list placement.
- Keep candidate-profile PocketPolitics referrals distinct from official sources. State the verified demo scope and access terms; never imply a matched personal profile or national coverage without evidence. See `docs/operations/pocketpolitics-referral.md`.
- Preserve the pre-election reference checksum and freeze boundary. Never create a reference retrospectively or grade a partial count as final. Enabling a new history year requires verified geography, source coverage and conservative identity linking. The 2026 importer now admits complete signed personal counts with their establishment status, preserving all source checks. See `docs/operations/election-transition-2026.md`.


- Candidate histories use election-scoped source numbers and the versioned full-name/age/municipality linker. Never force name-only identity matches or infer membership dates from a changed party candidature. Preserve normalized gzip checksums, re-run flags, actual-party denominators, source municipality membership for constituency comparisons, and null/zero distinctions. Every change compares the same election type and area four years earlier. Keep the compact candidate search and profile shards out of shared header bundles. See `docs/methodology/candidate-history-v1.md` and `docs/data-sources/candidate-history.md`.


- Universal search must rebuild from verified source identities and current page text, preserve bilingual URLs and exact party/candidate/constituency scope, and validate public payloads before showing results. Keep the index out of the shared header bundle. SCB locality links open municipality results with explicit scope; never infer district geometry or votes from a locality name. Preserve split localities and normalized/source checksums. See `docs/data-sources/universal-search.md`.

- The historical archive must distinguish largest party, year-specific bloc seat totals and the first government following the election. Use reviewed `election-outcomes.json` context, never infer government from vote-share rank. Preserve 349-seat coverage, the 175-seat threshold, separate cabinet/support parties and the 2018 election versus January 2019 formation. See `docs/methodology/election-outcomes-v1.md`.

- Preserve the scroll-aware header and localized location trail. Keep the sliding surface free of an outer shadow and shadow fade. The map owns geographic breadcrumb names; do not infer labels from codes or leave a previous page's location visible after navigation. Verify downward hiding, upward reveal, keyboard access and mobile menu visibility.
- Preserve the full-screen PWA viewport in both language roots and the 404. Keep top safe-area spacing on the disappearing header, with no permanent body top inset. Check menu/footer safety, status-icon contrast and actual installed iPhone behavior separately from browser viewport emulation.
- The header uses the owner-supplied CodePen direction slide. On desktop, native sticky positioning scrolls branding away first; upward scrolling reveals navigation and the location trail. On mobile, upward scrolling returns the original logo/language/theme/Menu toolbar; breadcrumbs remain in normal page flow near the top. Keep one moving surface per breakpoint and the same 0.3-second transform transition in both directions. Do not restore moving document anchors, spacer/margin balancing or display-mode swaps. Preserve menu/keyboard access, reduced motion and safe-area padding on the moving surface. Verify slow reversals and keep native iPhone acceptance separate. See `docs/operations/header-motion.md`.

- The 2026 result explorer uses official 2026 GIS boundaries and signed district distributions for RD/RF/KF votes and 2022 comparisons, with independently retained counting stages. Never represent reported local votes as 2026 personal votes. Keep same-archive district reconciliation, null collection turnout, explicit non-comparable districts and lazy geometry routes; see `docs/operations/maps-2026.md`. The separate historical local explorer uses 21 administrative counties, 290 municipalities and 2022 district boundaries; never substitute Riksdag constituency codes for county codes. Retain exact municipality-to-constituency links for candidate tables.
- Keep local history and personal-vote source/output checksums, the four official GIS name fallbacks and the two ambiguous shared-baseline district cases. Only verified district comparisons can produce 2018 history or swing. See `docs/data-sources/local-election-geography.md`.
- Include collection votes exactly once in higher-level totals, without mapping them onto physical districts or treating them all as overseas votes. An absent electorate or unavailable history is null, not zero.
- Personal-vote data is election/party/candidate/constituency scoped. Sum distinct ballot-list counts, use the actual party's votes as denominator, and never mislabel constituency personal votes as municipal/district observations. Reaching the 5% threshold is not proof of election.
- Personal-vote navigation must expose all constituencies in the selected county even within a municipality/district. Default to the area's actual constituency, identify the separate scope when another is selected, and clear the override on geographic navigation while preserving it across language/history changes.
- Keep local APIs static and `.json`-suffixed, validate detail payloads, preserve query state on language changes, and verify failure/retry behavior. These imports must not modify forecast parameters or the independent 2026 live feed.

- Keep Swedish default pages and English `/en/` pages complete and separate. Localize server text before serialization, and preserve machine keys, URLs and numeric inputs. Verify hydration and interactive error states in both languages.
- SVT Valu is a separately reviewed national POLL snapshot. Preserve the source index identity, hashes, rounding, actual retrieval time and sample context; never import the widget’s simulated votes/seats or feed the survey into official results, the frozen forecast or nowcast without a separately reviewed method change. See `docs/data-sources/svt-valu-2026.md`.
- Valnatten uses a locally clipped broadcast ident: preserve the original crown, transform/opacity-only decorative motion, offscreen/reduced-motion pausing, real polling-station closing time and explicit waiting/receiving/delayed states. Animation is not a data signal, and 20:00 is not a promised first-result time. Never animate or invent numerical election results.
- The optional election-night nowcast is a separate experimental MODEL. Preserve minimum-support gates, independent district signatures, same-archive reconciliation, collection-vote treatment, source/baseline identities and the frozen pre-election reference. Synthetic reporting-order stress tests are not an actual valnatt replay; sensitivity ranges are not calibrated confidence intervals. Model failure must never block official results. The owner requested unvalidated bloc-majority probabilities: label their unestablished accuracy directly beside the numbers, define victory as 175 seats (not forming a government), preserve counted votes and disclose unresolved OTHER simulations without changing the denominator. V2 selects regularized geographic swing using municipality-held-out reported results only. Preserve effective-sample, extrapolation and geography gates; never feed unreported outcomes into fitting or selection. Reproduce both historical elections and all twelve orders per election, including regressions, before release. Use the archived live-data commits for prospective evaluation only after a complete later final count. See `docs/methodology/election-nowcast-v2.md`.
- The live refresh uses bounded four-hour watches with five-minute pauses during 13–30 September and explicit workflow handoff. Preserve the hard date cutoff, one publisher at a time, single-run audits and source failure retention; never replace an unavailable result with rehearsal data.
- The `live-data` branch publishes only `election-2026.json` and `area-results-2026.json`; never merge it into `main`. The second file contains independently verified RD/RF/KF areas and municipal summaries. Preserve the exact two-file publication allowlist. Preserve independent preliminary/final-count snapshots and the last verified data on source failure. Never publish rehearsal data as production results.
- Keep the pinned Valmyndigheten certificate, preparation manifests, phase/identity checks and official arithmetic checks intact. A source or certificate change requires review and regression coverage. Follow `docs/operations/election-night-2026.md`.

- The downloaded Valmyndigheten workbook is intentionally untracked. Regenerate normalized outputs with `npm run data:import` and verify them with `npm run data:verify`.
- Keep the accepted SwedishPolls CSV snapshot tracked with its source commit, row count, dates, cross-checks and SHA-256 in `data/raw/polls/source-manifest.json`.
- Preserve reviewed publication-date corrections in `lib/forecast/source-corrections.ts`, with primary sources and adapter version in the public forecast. Never edit the immutable upstream CSV to conceal a correction.
- Historical forecast windows move with the current horizon. Validate their cutoffs, poll/house counts and frozen year/role split against eligible input rows; never freeze moving counts to one release.
- Forecast v1 beta is frozen at a 180-day window and 28-day half-life, calibrated on 2010–2018 with 2022 as the locked holdout. Do not silently retune it.
- Regenerate the forecast with `npm run data:forecast:generate`. Use `npm run data:polls:update` for the validated upstream refresh; a rejected source must leave the last-known-good snapshot intact.
- Keep `docs/methodology/forecast-v1.md`, `docs/data-sources/opinion-polls.md` and the implementation synchronized.
- Government-formation statements belong in `data/context/government-formation-2026.json` with dated sources and DECLARED/CONTEXT labels; the poll refresh must not rewrite them.
- Preserve URLs, retrieval dates, expected official totals and checksums in `data/raw/valmyndigheten/source-manifest.json`.
- Preserve all 21 GIS archive URLs/checksums and the normalized geometry checksum in `data/raw/valmyndigheten/geography-source-manifest.json`; never mix 2022 results with silently substituted 2026 boundaries.
- Preserve the historical mandate inputs, official expected outcomes, 2026 fixed-seat structure and normalized checksum in `data/raw/valmyndigheten/seat-source-manifest.json`; regenerate with `npm run data:import:seats`.
- Keep the canonical party registry in `lib/parties.ts`; source-name mappings belong in the Valmyndigheten adapter layer.
- Do not replace local party assets without updating `docs/data-sources/party-assets.md` with the new source, date and SHA-256.
- Version indicator behavior and keep `docs/methodology/indicators-v1.md` synchronized with calculations.
- Version simulator rules and assumptions, keep `docs/methodology/simulator-v1.md` synchronized, and retain exact historical mandate backtests.
- Run `npm run data:verify` and `npm run check` before handoff. Keep this file, `README.md` and `CODEX_HANDOFF.md` aligned with implementation reality.

## Runtime isolation

- Run the development server only through `npm run dev`; its preflight must pass before Next.js starts.
- Local development is fixed to `127.0.0.1:4317`. Do not use automatic port fallback, `0.0.0.0`, ports `3000`, `3001`, `3100`, `8000` or `8790`, or a port referenced by a local tunnel/service definition.
- The preflight must verify the package, repository root, GitHub remote, an allowed `main`, `agent/foundation` or `codex/*` branch, free port and absence of a tunnel/service route to the development port.
- Do not modify other repositories, `~/Library/Application Support/WilliamRydhRadio`, launchd jobs, tunnels or unrelated domains while working on Politicalverse.
- The owner authorized migration of `politicalverse.se` from Loopia DNS to its own Cloudflare zone. Public static releases remain on this repository's GitHub Pages workflow, using the custom domain and root base path. Cloudflare routes `/admin*` and `/insights/*` to `politicalverse-insights`, with its own EU D1 database. The separate public `politicalverse-sharing` Worker owns `/people*`, `/en/people*` and `/share/candidate/*` for candidate metadata/images; it has no access to private analytics or secrets. Do not reuse another project's hosting target, secrets, database or domain. Keep DNSSEC enabled after migration.
- Preserve the independent domain-health schedule and verification after both public deployment paths. Fail on incorrect DNS/DNSSEC, parking content or lost redirect paths; never use forced addresses as proof of ordinary public access. DNS changes remain deliberate, with no automatic nameserver rewrite or DNSSEC disablement. See `docs/operations/domain-health.md`.
- The isolated Worker integration suite may bind only `127.0.0.1:4317`, with in-memory test data and no concurrent Next development server. Never run tests against the production database.
- Analytics starts after explicit consent. Use only the approved closed route/event vocabulary; no search text, candidate or party selections, raw referrer URLs or visitor IPs in statistics. All admin endpoints require server-side sessions. Keep encrypted secrets out of static exports and source control. See `docs/operations/insights.md`.
- Google Analytics uses the shared consent/admin gates and sanitised manual route events. Keep enhanced measurement off and `send_page_view: false`, so client navigation does not double-count. The Google-labelled `pv-statistics-v2` choice supersedes old first-party-only approval. Retain the Search Console DNS-verification TXT and the exact matching Politicalverse web-stream link.
- Browser QA must use a new temporary tab pointed explicitly at the fixed loopback URL or `https://politicalverse.se/` or the Politicalverse GitHub Pages URL and close it after verification.
