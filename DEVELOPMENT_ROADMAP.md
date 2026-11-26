# VākyaRama — Software Development Roadmap

This roadmap covers the software product only. AI/model training, model files, retrieval infrastructure, and dataset ingestion are intentionally deferred. The product context may describe those future capabilities, but they are not part of the current implementation scope.

## Phase 0 — Repository orientation and foundation plan

- Inspect the current repository and the installed development environment.
- Identify whether any code, package manifests, tests, or configuration already exist.
- Recommend a minimal frontend/backend structure and explain technology choices.
- Identify required tools and dependencies without installing them.
- Return the exact files and directories proposed for the first scaffold.

Exit condition: the user reviews and approves the repository plan.

## Phase 1 — Minimal application scaffold

- Create the approved frontend and backend structure.
- Establish coding conventions, linting, formatting, type checking, and tests.
- Add a basic application shell and backend health endpoint.
- Add local setup instructions and an environment-variable example only if needed.

Exit condition: the project runs locally using documented commands; baseline checks pass.

## Phase 2 — Shared interface and navigation

- Implement the VākyaRama visual identity and responsive layout.
- Add navigation for Discover, Explorer, Quest, and Animate.
- Add shared layout, error, loading, empty, and not-yet-available states.
- Use no real AI/model integration.

Exit condition: all four module entry points are navigable and responsive.

## Phase 3 — Discover interface prototype

- Build the conversation UI, message history, source-selection controls, and evidence panel.
- Use a deterministic, clearly labelled mock response provider only.
- Keep the future response-provider contract replaceable.

Exit condition: the interaction can be demonstrated end-to-end without claiming a real model is connected.

## Phase 4 — Explorer interface prototype

- Build browsing/search layouts for works, Kandas, episodes, characters, relationships, and passages.
- Use only clearly labelled mock fixtures until approved source data is prepared.
- Do not invent textual facts or verse citations.

Exit condition: a user can navigate the prototype information architecture and inspect demo records.

## Phase 5 — Quest interface prototype

- Build quiz session, question, answer feedback, score, and progress screens.
- Use a small labelled demo question set, not generated or unverified source questions.

Exit condition: a complete demo quiz flow passes tests.

## Phase 6 — Animate planning interface

- Build episode selection, script/scene outline, storyboard review, and generation-status screens.
- Use static demo assets or placeholders only when clearly labelled.
- Do not connect image, audio, or video-generation services yet.

Exit condition: users can review a storyboard prototype without invoking external generation services.

## Deferred phase — Data and AI integration

This phase begins only after the software interfaces are stable and the user authorizes it. It will require separate decisions on source-data licensing, dataset packaging, ingestion, model serving, retrieval, citations, evaluation, and media-generation providers. No training files, checkpoints, or datasets should be copied into the current application repository by default.

## Sequencing rules

- Start with Phase 0; do not generate the application before the repository plan is reviewed.
- Build the frontend and basic application infrastructure independently of model availability.
- Use mock providers and demo fixtures only where they materially support software development.
- Keep all future model and dataset integration deferred and replaceable.
- Complete and review each phase before starting the next.
