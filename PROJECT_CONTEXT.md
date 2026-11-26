# VākyaRama — Project Context and Product Specification

**Project title:** VākyaRama: An AI-Powered Platform for Rāmakathā Exploration and Interactive Storytelling  
**Product identity:** A unified Rāmakathā AI ecosystem  
**Primary audiences:** Students, teachers, researchers, serious readers, and general audiences  
**Document status:** Product and software-development baseline (v1.0)  
**Last updated:** 26 November 2026

---

## 1. Purpose of this document

This document is the primary product-context reference for VākyaRama software development. Human contributors and Codex should use it to understand the product, its intended users, applications, known data and model status, architectural boundaries, and delivery priorities.

It is a product and engineering brief, not a claim that all described capabilities already exist. Requirements are classified as **current**, **planned**, **proposed**, or **future** wherever that distinction matters. When code, repository state, or verified evaluation results contradict an assumption in this document, inspect the evidence and ask for clarification before making a consequential change. Do not silently invent missing facts.

## 2. Product definition

VākyaRama is a unified AI-powered platform for exploring Rāmakathā through conversational question answering, structured textual knowledge, interactive learning, and AI-assisted visual storytelling.

The platform is built around multiple textual traditions and editions that narrate the story of Rama. Its initial primary sources are:

1. Valmiki Ramayana.
2. Tulsidas's Ramcharitmanas.

These are related but distinct literary works and textual traditions. The product must preserve their source identity, wording, structure, and differences. It must not blend their accounts into one assumed canonical narrative. Where sources differ, make the source distinction visible and explain the difference with evidence.

**Core principle:** one shared knowledge and AI foundation should power multiple connected applications. The model is an enabling component, not the entire product.

## 3. Vision, mission, and objectives

### Vision

Make Rāmakathā accessible and explorable through reliable textual knowledge and engaging digital experiences.

### Mission

Combine domain-adapted language modelling, retrieval-augmented generation, structured knowledge representation, interactive learning, and AI-assisted media generation while retaining traceability to source texts.

### Product objectives

- Help users ask natural-language questions and receive answers grounded in identifiable passages.
- Organise characters, events, episodes, relationships, and places into a navigable knowledge system.
- Support comparative exploration of different textual traditions without erasing their differences.
- Make learning engaging through quizzes and source-based challenges.
- Turn selected, source-grounded episodes into scripts, storyboards, and eventually animated media.
- Support both accessible learning experiences and more detailed research-oriented exploration.

## 4. Audiences and user modes

VākyaRama has a broad audience, but should not become a confusing collection of unrelated interfaces. Provide a coherent product with two experience modes:

### 4.1 Learner / general-reader mode

Optimise for clear explanations, approachable language, visual exploration, guided discovery, quizzes, and progress. This mode is suitable for students, teachers using the platform with students, and general audiences.

### 4.2 Research / detailed-reading mode

Optimise for source and edition selection, original text and translation where available, precise passage references, comparative reading, character/event relationships, and transparent limitations. This mode is suitable for teachers, researchers, and serious readers.

Both modes use the same source-of-truth data and application services. They differ in presentation and level of detail, not in factual standards.

## 5. Product modules

The ecosystem consists of four connected modules. The first release should prioritise the first three; the fourth should begin as a limited storyboard prototype.

### 5.1 VākyaRama Discover — conversational AI

**Purpose:** answer questions about Rāmakathā using relevant source passages.

Planned capabilities:
- Natural-language question input.
- Follow-up questions with conversation context.
- Source/work/edition selection and filtering.
- Answers about characters, events, episodes, relationships, places, verses, and teachings.
- Supporting passages and precise source references alongside answers.
- Comparative questions across source traditions.
- Clear abstention or clarification when evidence is insufficient.
- English and Hindi user-interface support as an initial localisation goal; actual language-generation quality must be evaluated before being advertised.

**Mandatory behaviour:** factual claims must be traceable to source evidence. A fluent answer without supporting evidence is not considered a successful answer.

### 5.2 VākyaRama Explorer — structured knowledge and learning

**Purpose:** let users explore the source material without having to formulate a question.

Planned capabilities:
- Browse works and their Kandas/sections.
- Browse episodes and events.
- Character profiles and aliases.
- Family trees and relationship networks.
- Event timelines, with chronology tied to source evidence.
- Places and journeys where the sources provide sufficient information.
- Original passages, translations, word meanings, and references when available in the selected source.
- Comparison of corresponding events or descriptions across sources.
- Direct links to related Discover, Quest, and Animate experiences.

Structured records must back family trees, timelines, and relationship graphs. Do not ask a language model to invent these structures at request time.

### 5.3 VākyaRama Quest — interactive learning and game experiences

**Purpose:** make source-based learning interactive.

Planned capabilities:
- Multiple-choice quizzes and true/false questions.
- Character identification from clues.
- Match characters to relationships or events.
- Arrange events in a source-aware sequence.
- Identify episodes from passages or descriptions.
- Difficulty levels, scores, achievements, and learning progress.
- Explanation and source references for correct answers.

Use a curated question bank as the initial source of truth. AI-generated questions may be introduced only with validation against source passages and answer keys. Do not publish unreviewed model-generated trivia as verified fact.

### 5.4 VākyaRama Animate — AI-assisted visual storytelling

**Purpose:** turn selected episodes into source-grounded visual story experiences.

Initial prototype capabilities:
- Select a source work and episode.
- Generate a narrative outline and script grounded in cited passages.
- Divide a script into scenes.
- Produce scene descriptions, character descriptions, and storyboard prompts.
- Generate storyboard images using a separate image-generation service.
- Prepare narration and dialogue text.
- Preserve source references for each scene and flag creative additions.

Future capabilities:
- Voice generation, video/animation generation, editing, and export.

**Important boundary:** the VākyaRama language model is not itself a video generator. It supplies textual understanding, script generation, scene planning, and evidence links. Separate visual/audio models or services perform media generation. Full animation production is not a first-release requirement.

## 6. First-release scope and non-goals

### 6.1 First-release scope

The first complete release should include:

- A responsive web platform with a consistent design system.
- A working application shell and navigation for the four modules.
- VākyaRama Discover with an interchangeable AI-provider interface and a clearly labelled demo/mock provider until the real model is integrated.
- VākyaRama Explorer with a useful initial set of structured characters, events, episodes, and source passages.
- VākyaRama Quest with a small, curated, source-referenced quiz bank and core quiz flow.
- VākyaRama Animate as an episode-to-script/scene/storyboard prototype; image/video services may be deferred.
- A shared backend API, data model, basic session/user handling as appropriate, and automated tests.
- Documentation explaining setup, configuration, data provenance, limitations, and how to replace mock services with real services.

### 6.2 Explicit non-goals for the initial release

- Training or fine-tuning the language model inside the web application.
- Replacing or silently modifying the existing research training pipeline.
- Claiming that the current model or RAG pipeline is production-ready.
- Full-scale AI video generation or a commercial animation studio.
- A fully featured multiplayer game or real-time virtual world.
- Automatically inventing canonical family trees, timelines, places, or textual facts.
- Treating one edition or translation as the definitive representation of every tradition.
- Adding new textual traditions before the initial corpus and provenance pipeline are stable.

## 7. Existing research assets and current state

The following is the known project baseline as of 26 November 2026. Verify actual files and versions before changing or reusing them.

### 7.1 Source corpus

- IIT Kanpur Valmiki Ramayana corpus: Sanskrit, English translation, and word meanings; six Kandas in the current collected coverage, with no Uttara Kanda.
- valmikiramayan.net corpus: Sanskrit, English translation, and word meanings; six Kandas in the current collected coverage.
- IIT Kanpur Ramcharitmanas corpus: Awadhi/Hindi; seven Kandas.
- A cleaned combined corpus has 2,152 records.
- `source_documents_v1` contains 4,287 field-level documents.
- `chunk_documents_v1` contains 23,684 chunks: Ramcharitmanas 1,144; IIT Kanpur Valmiki 9,311; valmikiramayan.net 13,229.
- Existing embeddings use an E5-small model with 384 dimensions.

The precise coverage and metadata vary by source. The Valmiki corpus currently available to this project does not include Uttara Kanda. Do not imply complete coverage of every edition or recension.

### 7.2 Existing retrieval baseline

A RAG prototype and a 50-question benchmark already exist. Semantic retrieval has missed some narrative questions and ranking issues remain. The software must therefore keep retrieval, ranking, generation, and citation validation as separate components so they can be evaluated and improved independently.

### 7.3 Model-training baseline

- Base model: `unsloth/Llama-3.2-3B-Instruct`.
- Pinned model revision: `006f5dcd1393c3add266de40994ba96225e9689d`.
- Fine-tuning method: LoRA/PEFT, rank 16, alpha 16.
- Prepared training chunks: 16,125; validation chunks: 838; maximum sequence length: 2,048.
- Planned schedule: 3 epochs, 2,015 optimizer updates per epoch, 6,045 total updates.
- Latest known progress: global step 3,300 of 6,045; remote checkpoint backup version 34 was verified.
- Best known validation loss: 2.284797 at the end of epoch 1. Epoch 2 validation was not yet complete at the last recorded state.

The model is still in training according to the latest recorded state. Do not describe it as fully trained, validated, deployed, or production-ready. The model-serving interface should be designed now, while actual integration remains a later milestone after training and evaluation.

### 7.4 Existing assets to preserve

- Research corpus, source manifests, prepared training and validation datasets, evaluation benchmark, and historical training checkpoints/logs.
- The latest verified remote training checkpoint and all previous backup dataset versions.
- Historical recovery notebooks and prior checkpoints unless the owner explicitly authorises a change.

Application development must not overwrite, rename, delete, or repurpose research-training assets.

## 8. Product and engineering principles

1. **Source-grounded:** factual content must link to the source passages that support it.
2. **Tradition-aware:** preserve work, edition, language, and source identity; show differences rather than merging them.
3. **Evidence before fluency:** unsupported claims must be qualified, clarified, or declined.
4. **Modular:** Discover, Explorer, Quest, and Animate share data and services but keep their feature logic separated.
5. **Model-independent application layer:** application screens and domain workflows must work with mock providers before the real model is integrated.
6. **Replaceable providers:** model inference, retrieval, image generation, and audio/video generation should be behind explicit interfaces.
7. **Traceability:** store source IDs and reference metadata with every structured fact, quiz answer, and generated scene where relevant.
8. **Incremental delivery:** implement and verify one small phase at a time.
9. **No fabricated data:** demo fixtures must be clearly labelled and must not masquerade as verified source facts.
10. **Maintainability:** prefer readable, tested code and clear module boundaries over premature complexity.

## 9. Proposed technical architecture

The following is the recommended starting architecture. Treat it as a proposal to validate during repository setup, not an immutable mandate. If the repository already contains a sound implementation, inspect it before replacing anything.

### 9.1 Frontend

- Next.js with React and TypeScript.
- Tailwind CSS for styling, with accessible reusable UI components.
- Responsive web experience for desktop and mobile browsers.
- One design system shared by the four modules.

### 9.2 Backend and application API

- Python with FastAPI.
- Versioned REST API under `/api/v1`.
- Pydantic request/response schemas.
- Explicit service interfaces for AI, retrieval, quiz generation/validation, and media generation.
- Backend owns business rules and evidence validation; frontend must not hardcode factual source content as if it were authoritative.

### 9.3 Database and search

- PostgreSQL for structured application and knowledge data.
- pgvector for embedding storage and vector retrieval, subject to a prototype performance test.
- PostgreSQL full-text search for exact names, phrases, and references.
- Hybrid retrieval should combine lexical and vector candidates, then rerank them where evaluation demonstrates benefit.
- Object storage for generated images, audio, video, and larger media assets.

### 9.4 AI and model-serving layer (later integration)

- Existing Llama 3.2 3B base model; the LoRA adapter is still being trained and must be integrated only after training and evaluation are complete.
- Transformers and PEFT for model loading/inference, pending evaluation of the best serving option.
- Existing E5-small embedding model for semantic retrieval, subject to retrieval benchmark results.
- A provider interface so the backend does not depend directly on a particular model runtime.
- The model should not own database access or citations; the backend supplies evidence and validates references.

### 9.5 Media generation (later integration)

- Separate provider interfaces for image generation, speech/audio, and video generation.
- Asynchronous job handling for time-consuming tasks.
- Persistent job status and error reporting.
- Human review before publishing generated media.

## 10. Suggested repository structure

Use this as an initial target layout; adjust only after inspecting the actual repository.

```text
vakyarama/
├── AGENTS.md
├── README.md
├── PROJECT_CONTEXT.md
├── DEVELOPMENT_ROADMAP.md
├── docs/
│   ├── architecture.md
│   ├── data-model.md
│   ├── api-contracts.md
│   ├── source-provenance.md
│   └── decisions/
├── apps/
│   └── web/                 # Next.js frontend
├── services/
│   ├── api/                 # FastAPI application backend
│   └── ai/                  # Future model, retrieval, and media adapters
├── packages/
│   └── shared/              # Shared schemas/types if needed
├── data/
│   ├── fixtures/            # Clearly labelled development fixtures only
│   └── seed/                # Approved structured seed data
├── tests/
└── infra/
    └── docker/
```

Do not copy large research datasets, model weights, training checkpoints, API tokens, or generated media into source control. Use environment variables and documented local paths for external assets.

## 11. Initial domain model

The data model should preserve provenance. The exact relational schema should be designed and reviewed before implementation.

Initial entities and their provenance requirements:

- `source_work`: literary work or tradition; retain stable work identity.
- `source_edition`: specific edition or digital source; retain publisher/site, edition details, URL, and rights notes.
- `source_document`: document or structural unit; retain original source reference and parent work/edition.
- `passage`: verse, section, paragraph, or passage; retain the exact source location and do not fabricate missing references.
- `text_chunk`: retrieval unit; link to the parent passage/document and chunking version.
- `embedding`: vector representation; retain model name, revision, dimension, and source chunk.
- `character`: character record; retain aliases and source-backed descriptions.
- `character_relation`: relationship between characters; retain relation type and supporting passage(s).
- `event`: narrative event or episode; retain source work, textual location, and ordering evidence.
- `event_source`: link between an event and passages; retain supporting and, where applicable, contradicting passages.
- `place`: place mentioned in a source; retain source-backed name and context.
- `quiz_item`: question, options, answer, and explanation; retain reviewed answer and supporting passage(s).
- `story_project`: user's selected story/episode; retain source and episode identity.
- `story_scene`: scene in a generated script/storyboard; retain passage links and creative-addition flags.
- `media_asset`: generated or uploaded media; retain generator, prompt/metadata, owner, storage key, and review status.
- `user`, `session`, `progress`: platform usage and learning state; apply privacy and retention controls.

### Required source metadata

Where available, store:
- Work and edition identifiers.
- Source URL or repository identifier.
- Kanda/section/sarga/verse or equivalent source location.
- Language and content type (original text, translation, word meaning, commentary).
- Original text and translation as distinct fields/records.
- Ingestion and transformation version.
- Rights/licensing note and attribution requirements.

A source may not provide every field. Missing metadata must remain missing or explicitly marked unknown; never infer a precise verse reference from nearby text.

## 12. Initial API surface

These are proposed contracts to refine during backend design.

Initial endpoint proposals:

- `POST /api/v1/chat` — submit a grounded question and return an answer with evidence.
- `GET /api/v1/sources` — list works, editions, and available source filters.
- `GET /api/v1/passages/{id}` — retrieve a passage with its provenance.
- `GET /api/v1/characters` — search or browse character records.
- `GET /api/v1/characters/{id}` — retrieve a character profile and relationships.
- `GET /api/v1/events` — search or browse events and episodes.
- `GET /api/v1/events/{id}` — retrieve an event and its source evidence.
- `POST /api/v1/compare` — compare selected passages or events across sources.
- `POST /api/v1/quiz/sessions` — create a quiz session.
- `POST /api/v1/quiz/answer` — submit an answer and return explanation/evidence.
- `POST /api/v1/story-projects` — create a storyboard/script project.
- `GET /api/v1/story-projects/{id}` — retrieve project status and generated content.

### Chat response contract principle

A response should separate generated prose from evidence metadata. It should include an evidence status such as `supported`, `partially_supported`, or `insufficient_evidence`, plus source IDs, display references, and the retrieved passages used. The API must not return a fabricated citation to satisfy a UI requirement.

## 13. Mock-first development and future AI integration

Application development must begin before the domain-adapted model is ready. This is intentional.

### 13.1 Develop now with provider interfaces

Define explicit interfaces such as:
- `ChatProvider` — accepts a question and supplied context; returns a typed response.
- `RetrievalProvider` — returns candidate passages with source metadata and scores.
- `KnowledgeProvider` — serves character, event, place, and passage records.
- `QuizProvider` — serves validated questions and evaluates submissions.
- `MediaGenerationProvider` — creates script/storyboard/media jobs.

Implement mock providers using a small, curated development fixture set. The mock provider should return deterministic example results and be clearly identified as demo mode in the UI and API.

### 13.2 Do not fake model integration

- Never label a mock answer as an answer generated by the trained VākyaRama model.
- Never invent source passages, verse numbers, or textual evidence in fixtures.
- Clearly distinguish illustrative demo content from verified source-backed seed records.
- Keep the frontend independent of whether a mock or real AI provider is configured.

### 13.3 Later replacement with real services

After model training and evaluation, replace the mock chat/retrieval providers with implementations that load the evaluated adapter, run retrieval, construct prompts with source passages, validate citations, and return the same API response schema. Application code should not need a redesign when the provider changes.

## 14. Non-functional requirements

### Reliability
- Validate API inputs and return consistent errors.
- Add health/readiness endpoints for backend and provider status.
- Make long-running media jobs resumable or safely retryable.
- Do not lose user progress or generated project metadata on a normal application restart.

### Security and privacy
- Never commit secrets, API keys, access tokens, or local credential files.
- Use environment variables for secrets and a checked-in `.env.example` with placeholders only.
- Validate and sanitise user input; use parameterised database access.
- Apply appropriate authentication and authorisation before storing personal progress or private work.
- Minimise stored personal data and document retention/deletion behaviour.

### Accessibility and usability
- Responsive layouts for desktop and mobile.
- Keyboard-accessible navigation and controls.
- Semantic HTML, readable contrast, and clear loading/error/empty states.
- Distinguish source quotations from generated explanations in the interface.

### Performance
- Avoid loading the full corpus into browser memory.
- Paginate large browse/search results.
- Use indexes for text, relationships, and vectors where justified.
- Run model inference as a separate service so it can scale independently from the frontend/API.

### Maintainability
- Type-safe frontend contracts and typed backend schemas.
- Automated unit and integration tests for critical workflows.
- Database migrations for schema changes.
- Document configuration, setup, and operational assumptions.

## 15. Acceptance criteria for the first complete release

The first release is acceptable when:

1. A new developer can install and run the application using documented steps.
2. The responsive web application has a coherent navigation system and all four module entry points.
3. Discover can answer through a clearly labelled mock provider and display structured demo evidence without claiming real model integration.
4. Explorer can browse a validated starter set of characters, events, episodes, and source passages.
5. Quest supports a complete quiz flow with answer feedback and source references.
6. Animate can turn a selected approved episode into a script and scene/storyboard outline, with evidence links and creative-addition flags.
7. Source identity is preserved throughout browsing, answers, comparisons, questions, and story outputs.
8. Automated tests cover the critical API and application flows.
9. No secrets or large model/data files are committed to the repository.
10. Documentation describes current limitations and the steps required for real AI model integration.

AI quality targets must be set from a measured evaluation baseline. Do not present proposed numerical targets as achieved results.

## 16. Development roadmap

### Phase 0 — Repository foundation and architecture confirmation
- Inspect the repository and existing files.
- Confirm framework versions, module boundaries, naming, and deployment assumptions.
- Set up `AGENTS.md`, README, environment template, formatting/linting, tests, and minimal application shell.
- Create architecture and data-model records.

**Exit condition:** a reproducible local development environment and approved initial architecture.

### Phase 1 — Shared backend contracts and frontend shell
- Create the frontend shell, routing, navigation, responsive design system, and module entry pages.
- Create FastAPI application, health endpoint, API versioning, schemas, and error conventions.
- Define provider interfaces and mock implementations.

**Exit condition:** frontend communicates with backend mock endpoints; automated smoke tests pass.

### Phase 2 — Discover MVP
- Implement chat UI and request/response flow.
- Add source selector and evidence/citation component.
- Integrate deterministic mock chat and retrieval providers.
- Implement conversation state and clear demo-mode labelling.

**Exit condition:** a complete demo question-answer flow with evidence metadata and tests.

### Phase 3 — Explorer MVP and structured data
- Implement initial source, character, event, and passage schema.
- Seed a small validated dataset with provenance.
- Build character, episode, event, and passage views.
- Add source-aware comparison and basic relationship views.

**Exit condition:** users can navigate the validated starter knowledge base and open its supporting sources.

### Phase 4 — Quest MVP
- Define quiz schema and reviewed seed questions.
- Implement quiz sessions, answers, score, explanations, and progress.
- Add source links for each question and answer.

**Exit condition:** a complete tested quiz session can be completed and reviewed.

### Phase 5 — Animate prototype
- Implement episode selection and script/scene generation interface.
- Use a mock script provider initially, then a real provider after model integration.
- Add storyboard record model and evidence links.
- Add optional image-provider integration only after a separate scope/approval.

**Exit condition:** an approved episode produces a source-linked script and scene outline.

### Phase 6 — Real AI integration
- Complete and evaluate the model-training run.
- Consolidate training metrics and preserve experiment provenance.
- Evaluate retrieval and reranking independently.
- Implement model and retrieval providers behind the established contracts.
- Integrate citation validation, abstention, monitoring, and model-version tracking.

**Exit condition:** the application can use the evaluated model and RAG pipeline without changing core application workflows.

### Phase 7 — Integration, usability, and research evaluation
- Conduct regression, accessibility, security, and performance testing.
- Run the benchmark and user evaluation.
- Fix critical issues and document known limitations.
- Prepare demonstration and thesis evidence.

**Exit condition:** reproducible demonstration, test evidence, evaluation report, and final documentation.

## 17. Codex development workflow

Use Codex as an implementation partner operating within a controlled repository workflow, not as an autonomous product decision-maker.

Recommended approach:

1. Open the VākyaRama repository folder in Codex Desktop.
2. Keep this file, `AGENTS.md`, and `DEVELOPMENT_ROADMAP.md` in the repository.
3. Begin substantial work in Ask/Plan mode: request repository inspection, questions, architecture proposal, affected files, and tests before code changes.
4. Approve one bounded phase or task at a time.
5. Switch to Code mode for the approved task only.
6. Ask Codex to run relevant tests, inspect its diff, and report observed evidence.
7. Review changes before accepting them. Keep commits, pushes, deployments, paid services, and external data writes under explicit user control.
8. Update the roadmap and decision notes when a material product or architecture decision changes.

### Prompt structure

A useful implementation prompt should state:
- Objective and user outcome.
- Relevant repository files and product requirements.
- In-scope functionality.
- Explicit non-goals.
- Constraints and expected interfaces.
- Acceptance criteria.
- Tests and validation expected.
- Whether Codex is allowed to edit files or should only plan/review.

Avoid asking Codex to "build the entire platform" in one prompt. Work in small, reviewable increments.

## 18. Risks and unresolved decisions

The following remain open and should be resolved with evidence during the relevant phase:

- Final choice of authentication provider and account requirements.
- Whether PostgreSQL/pgvector is sufficient after measuring retrieval latency and quality.
- Model serving and deployment method after training and inference benchmarking.
- Which third-party image, audio, and video services to use, including pricing, access, and rights.
- Which source records and translations can legally be redistributed in the application; review licence and attribution requirements before publication.
- How much structured knowledge should be included in the first public/demo release.
- Final language-support scope and quality for Sanskrit, Awadhi/Hindi, and English.
- Hosting, budget, usage limits, and privacy requirements for public deployment.

Do not make a consequential irreversible decision on these matters without reviewing options and obtaining user approval.
