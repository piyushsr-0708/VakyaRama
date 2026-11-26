# First Codex Prompt — Repository Inspection Only

Use this prompt after placing the context files in the project root and opening the folder in Codex Desktop.

---

You are assisting with the VākyaRama software project. Before doing anything, read `AGENTS.md`, `PROJECT_CONTEXT.md`, `DEVELOPMENT_ROADMAP.md`, and the existing project description document completely.

This is a planning-only repository inspection. Do not create, edit, delete, rename, install, migrate, or execute project code yet.

Inspect the actual folder and report:

1. Current directory structure and existing files.
2. Existing code, if any, and detected technology stack.
3. Whether package managers, runtimes, tests, and development tools are available.
4. Missing items needed for Phase 0 and the minimal application scaffold.
5. A recommended frontend/backend project structure. Explain the role of each proposed directory without creating it.
6. The smallest Phase 0 implementation plan, listing exact files to create and why.
7. Proposed setup, lint, type-check, test, and build commands.
8. Risks, assumptions, and decisions requiring user approval.

Strict boundaries:

- Do not add, download, configure, integrate, train, fine-tune, or serve any AI model, embedding model, RAG pipeline, or media-generation model.
- Do not import or copy the research training dataset or source corpus. No dataset is required for repository orientation or the initial scaffold.
- Do not access or modify the separate Kaggle research environment, training notebooks, model checkpoints, adapters, benchmarks, or remote backup dataset.
- Do not install dependencies or create application code in this inspection task.
- Do not create external accounts, call paid APIs, deploy, commit, or push changes.
- Do not assume proposed technology choices are final; validate them against the actual environment and explain trade-offs.

Stop after presenting your inspection and plan. Wait for explicit user approval before making any changes.
