import type { DiscoverMessage } from "@/lib/discover/use-discover-session";
import { discoverSources } from "@/lib/discover/sources";
import { MessageComposer } from "@/components/discover/message-composer";

type ConversationPanelProps = {
  messages: DiscoverMessage[];
  onSend: (message: string) => boolean;
};

export function ConversationPanel({ messages, onSend }: ConversationPanelProps) {
  return (
    <section className="conversation-panel" aria-label="Discover conversation">
      <div className="conversation-heading">
        <div>
          <p className="discover-kicker">YOUR CURRENT SESSION</p>
          <h2>Conversation</h2>
        </div>
        <span className="local-session-tag"><span /> SESSION ONLY</span>
      </div>

      <div aria-label="Conversation messages" aria-live="polite" aria-relevant="additions" className={`conversation-messages ${messages.length ? "has-messages" : "is-welcome"}`} role="log">
        {messages.length === 0 ? (
          <div className="discover-welcome">
            <span className="discover-welcome-mark" aria-hidden="true">व</span>
            <p className="discover-kicker">VĀKYARAMA DISCOVER</p>
            <h3>Begin with a question.<br /><span>Stay close to the sources.</span></h3>
            <p className="discover-welcome-copy">Explore Rāmakathā with careful attention to the source and edition you select. Messages remain on this page only; leaving or refreshing clears them.</p>
            <div className="service-boundary"><span aria-hidden="true">i</span><p>AI response generation is not connected yet. Sending a message will not produce an answer.</p></div>
          </div>
        ) : (
          messages.map((message) => (
            <article className={`message-row message-${message.kind}`} key={message.id}>
              <span className={`message-avatar avatar-${message.kind}`} aria-hidden="true">{message.kind === "user" ? "Y" : "i"}</span>
              <div className="message-body">
                <div className="message-meta"><strong>{message.kind === "user" ? "You" : "Discover status"}</strong><span>{message.kind === "user" ? "YOUR MESSAGE" : "SERVICE NOTICE"}</span></div>
                <p>{message.text}</p>
                {message.kind === "user" && message.sourceIds && (
                  <div className="message-source-scope" aria-label="Sources selected for this message">
                    <span>SELECTED SOURCES · KEPT DISTINCT</span>
                    {discoverSources
                      .filter((source) => message.sourceIds?.includes(source.id))
                      .map((source) => (
                        <small key={source.id}>{source.work} · {source.edition}</small>
                      ))}
                  </div>
                )}
              </div>
            </article>
          ))
        )}
      </div>

      <MessageComposer onSend={onSend} />
      <p className="composer-disclaimer">Messages stay on this page only and are cleared when you leave or refresh.</p>
    </section>
  );
}
