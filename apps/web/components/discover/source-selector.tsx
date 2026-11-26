"use client";

import {
  allDiscoverSourceIds,
  discoverSources,
  type DiscoverSourceId,
} from "@/lib/discover/sources";

type SourceSelectorProps = {
  selectedSourceIds: DiscoverSourceId[];
  onToggleSource: (sourceId: DiscoverSourceId) => void;
  onSelectAll: () => void;
};

export function SourceSelector({
  selectedSourceIds,
  onToggleSource,
  onSelectAll,
}: SourceSelectorProps) {
  const allSelected = selectedSourceIds.length === allDiscoverSourceIds.length;

  return (
    <section className="discover-panel source-panel" aria-labelledby="sources-heading">
      <div className="discover-panel-heading">
        <div>
          <p className="discover-kicker">SCOPE YOUR READING</p>
          <h2 id="sources-heading">Sources</h2>
        </div>
        <span className="source-count">{selectedSourceIds.length} selected</span>
      </div>
      <p className="source-helper">Choose one edition or compare across all available sources. Each work stays distinct.</p>

      <label className="source-option source-option-all">
        <input
          checked={allSelected}
          onChange={onSelectAll}
          type="checkbox"
        />
        <span className="source-check" aria-hidden="true" />
        <span className="source-option-copy">
          <strong>All available sources</strong>
          <small>Keep each tradition and edition identified</small>
        </span>
      </label>

      <div className="source-divider" />
      <fieldset className="source-list">
        <legend className="visually-hidden">Select source editions</legend>
        {discoverSources.map((source) => {
          const isSelected = selectedSourceIds.includes(source.id);
          return (
            <label className="source-option" key={source.id}>
              <input
                checked={isSelected}
                disabled={isSelected && selectedSourceIds.length === 1}
                onChange={() => onToggleSource(source.id)}
                type="checkbox"
              />
              <span className="source-check" aria-hidden="true" />
              <span className="source-option-copy">
                <strong>{source.work}</strong>
                <small>{source.edition}</small>
              </span>
              <span
                aria-label={source.work === "Valmiki Ramayana" ? "Valmiki tradition" : "Ramcharitmanas tradition"}
                className={`tradition-pill ${source.work === "Valmiki Ramayana" ? "pill-valmiki" : "pill-manas"}`}
              >
                {source.work === "Valmiki Ramayana" ? "VR" : "RM"}
              </span>
            </label>
          );
        })}
      </fieldset>
      <div className="source-integrity"><span aria-hidden="true">◇</span> Traditions are never silently combined.</div>
    </section>
  );
}
