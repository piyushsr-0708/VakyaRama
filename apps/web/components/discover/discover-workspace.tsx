"use client";

import { ConversationPanel } from "@/components/discover/conversation-panel";
import { EvidencePanel } from "@/components/discover/evidence-panel";
import { SourceSelector } from "@/components/discover/source-selector";
import { useDiscoverSession } from "@/lib/discover/use-discover-session";

export function DiscoverWorkspace() {
  const session = useDiscoverSession();

  return (
    <div className="discover-workspace page-enter">
      <header className="discover-page-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> A SOURCE-AWARE READING SPACE</p>
          <h1>Discover</h1>
          <p>Bring a question. Keep every tradition in its own voice.</p>
        </div>
        <span className="discover-planned"><span /> AI RESPONSES NOT CONNECTED</span>
      </header>

      <div className="discover-grid">
        <ConversationPanel messages={session.messages} onSend={session.sendMessage} />
        <aside className="discover-context" aria-label="Sources and evidence">
          <SourceSelector
            onSelectAll={session.toggleAllSources}
            onToggleSource={session.toggleSource}
            selectedSourceIds={session.selectedSourceIds}
          />
          <EvidencePanel />
        </aside>
      </div>
      <footer className="discover-footer"><span>VākyaRama Discover · Frontend prototype</span><span>NO ANSWER OR PASSAGE IS GENERATED IN THIS PHASE</span></footer>
    </div>
  );
}
