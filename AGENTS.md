# MCA Healthcare — project standards

Build an honest, personalized hospital executive briefing that leads to a signal assessment before equipment recommendations.

## Structure

Three content routes: / (five sections: hero with the estimate and hospital address, how the loss happens, where the number comes from, the right path depends on the evidence, request form (with the survey request)), /evidence (the Alexian calculation with input values, conservative-by-design points, one caveat, three approved customer quotes from src/data/voices.ts, mechanism studies, sources), /why-mca (company profile from the MCA Profile 5-26-26 deck: numbers, BJC and MoBAP case studies, healthcare experience, MCA's unique project management framework, sales contact; data in src/data/mca.ts; never use the internal names "PQX" or "DLT"). /science, /methodology and /human-cost redirect to /evidence. API and metadata routes are infrastructure.

Goal of every page: the reader understands the hidden cost of poor coverage and requests a signal survey. Keep copy short. State the estimate's limits once, in one caveat block, plus source notes; do not repeat caveats in every section. Never show internal build notes ("supplied", "project brief", "pending", "awaiting", "demonstration") on the homepage or evidence page.

## Design

Signal theme: white ground, Merriweather headlines, Source Sans 3 body, yellow #FFDD44, orange #FA6404, sky #68CBF8, coral #E45863, ink #141414. Maintain accessible contrast, keyboard controls, mobile layout and reduced motion. Approved images only; central asset manifest.

## Integrity

Never invent hospital inputs, quotations, credentials, outcomes or backend success. Baseline is the calculator run of Dec 6, 2026 in src/data/hospital.ts: 1,100,000 sq ft -> 1,752 staff (EIA 628 sq ft), 100% uncovered (no-coverage scenario, the top of the range), 44 hours (SignalBoosters/Coleman Parkes 2019), $46.09/hr (BLS QCEW Cook County 2025) = $3,552,189 a year, $17,760,944 over five years. Say "up to" and state the no-coverage assumption once. Separate evidence from assumptions. The model is the Quiet Financial Loss Calculator (losscalculator.vercel.app, methodology v2.0): staff × uncovered share × 44 hours × BLS hourly wage (wages only, not loaded cost). Keep site numbers consistent with it; do not invent the campus inputs behind the baseline. Unknown hospital data stays unknown. No patient information in forms or analytics.

## Engineering

Strict TypeScript; reusable UI; server components by default. Hospital data in src/data/hospital.ts, research in src/data/research.ts. Server secrets stay server-side. No identifying analytics payloads. Contact success requires actual backend acceptance.

## Checks

From site/: npm run typecheck; npm run lint; npm test; npm run test:e2e; npm run build. Visually inspect 390, 768, 1440 widths. Test failure and unconfigured states.
