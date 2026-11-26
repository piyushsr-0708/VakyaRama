# VākyaRama — Repository Instructions for Codex

## Read before acting

Before planning or changing the repository, read:
1. `PROJECT_CONTEXT.md` — canonical product context and requirements.
2. The existing project description document in the repository.
3. `DEVELOPMENT_ROADMAP.md` — approved software-development sequence.

If a requirement is unclear or these documents conflict, report the conflict and ask before making a consequential assumption.

## Current development boundary

The current phase is software development only. Do not add, download, configure, train, fine-tune, serve, or integrate any language model, embedding model, RAG pipeline, model checkpoint, model adapter, or model-serving infrastructure.

Do not import the research training dataset or source corpus into the application yet. A dataset is not required for repository orientation, UI scaffolding, navigation, or basic application workflows. Use clearly labelled mock fixtures only when needed to demonstrate a screen or test a workflow. Do not present mock content as verified source material.

Do not modify or access the separate research/training environment, Kaggle notebooks, training datasets, benchmark, model checkpoints, or remote checkpoint backups.

## Product invariants

- VākyaRama is one connected Rāmakathā product with four modules: Discover, Explorer, Quest, and Animate.
- Treat the Valmiki Ramayana and Ramcharitmanas as distinct textual traditions. Do not silently merge their accounts.
- Never invent quotations, verse references, textual claims, relationships, chronology, or source citations.
- Build one coherent application, not four duplicated standalone systems.
- Keep future AI, retrieval, quiz-content, and media-generation integrations behind replaceable interfaces. Do not implement those integrations in the current phase.
- Mark all demonstration content as mock/demo wherever users might mistake it for verified content.

## Working method

- Inspect the repository before proposing changes. Do not assume it is empty or overwrite existing work.
- For each substantial task, use Ask/Plan mode first. Return a bounded plan, files to be changed, risks, and verification steps before editing.
- Implement only the task explicitly approved by the user. Do not continue into later roadmap phases automatically.
- Prefer small, testable changes over large one-shot code generation.
- Do not install dependencies, run migrations, add paid services, create external accounts, deploy, commit, push, or delete files without explicit approval.
- Keep credentials in environment variables. Never commit secrets or local environment files.
- Add or update tests for changed behaviour. Report commands actually run and their observed results.
- Provide loading, error, empty, and responsive states for user-facing screens.

## End-of-task report

At the end of each task, report:
1. What changed and which files changed.
2. Tests/checks run and actual results.
3. Known limitations or unverified behaviour.
4. Decisions that need user approval.
5. The next smallest useful task, without starting it automatically.
