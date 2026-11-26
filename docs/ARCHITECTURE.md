# VākyaRama Initial Application Architecture

## Scope

This document describes the software foundation only. The current scaffold does not connect a language model, retrieval system, embedding store, source corpus, database, or media-generation service.

## Application boundaries

`apps/web/` contains the Next.js App Router application. It owns the shared responsive shell, navigation, visual components, and module entry routes for Discover, Explorer, Quest, and Animate. At this stage, each module is explicitly marked as planned or in development. The interface contains no generated answers, source quotations, or invented story facts.

`services/api/` contains the FastAPI application. It exposes versioned routes under `/api/v1`, currently only a health check. CORS allows the configured local frontend origin through `VAKYARAMA_FRONTEND_ORIGIN`, which defaults to `http://localhost:3000` for local development.

## Future shared services

As approved product phases add features, the frontend can call shared API services instead of implementing source or domain rules in individual module pages. The API will preserve work and edition identity, keeping the Valmiki Ramayana and Ramcharitmanas distinct in records and responses. Future service interfaces for chat, retrieval, knowledge browsing, quizzes, and story planning should be added only with their relevant feature phases. Model, dataset, and media integrations remain deferred and require separate approval.

## Proposed Discover API contract

The current Discover page is a frontend-only prototype. It keeps selected source IDs and messages in React state for the current page session, then reports that answer generation is disconnected. It does not call the API or generate an answer.

When chat is authorized and implemented in a later phase, the proposed request is:

```http
POST /api/v1/chat
Content-Type: application/json
```

```json
{
  "question": "string supplied by the user",
  "source_ids": ["valmiki-iitk", "valmiki-valmikiramayan-net", "ramcharitmanas-iitk"]
}
```

The client should send the selected IDs explicitly. Selecting all sources means sending all IDs; it must not cause the service to merge the traditions or editions into one unlabeled source.

The proposed response separates answer text, evidence status, and source evidence:

```json
{
  "answer": "string or null",
  "evidence_status": "supported | partially_supported | insufficient_evidence",
  "evidence": [
    {
      "source_id": "stable source identifier",
      "work": "source work name",
      "edition": "edition name",
      "kanda": "string or null",
      "sarga_or_reference": "string or null",
      "verse_reference": "string or null",
      "passage": "source text or null",
      "translation": "translation text or null"
    }
  ]
}
```

Missing source locations or translations remain null or absent; they must never be inferred. An insufficient-evidence response should not invent an answer or a citation. The UI evidence panel is shaped to display these provenance fields when a reviewed service contract is implemented. This proposed contract is documentation only; no chat or evidence endpoint is implemented in this phase.

## Local development

Run the frontend and API as separate processes. The frontend currently needs no backend connection to render its shell. The health endpoint is available at `/api/v1/health` when the API is running. No database, authentication, or deployment assumptions are established by this scaffold.
