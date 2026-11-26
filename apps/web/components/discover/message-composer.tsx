"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";

type MessageComposerProps = {
  onSend: (message: string) => boolean;
};

export function MessageComposer({ onSend }: MessageComposerProps) {
  const [draft, setDraft] = useState("");

  function submit(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (onSend(draft)) setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <form className="message-composer" onSubmit={submit}>
      <label className="visually-hidden" htmlFor="discover-message">Your question</label>
      <textarea
        autoComplete="off"
        id="discover-message"
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question about Rāmakathā…"
        rows={2}
        value={draft}
      />
      <div className="composer-bottom">
        <span className="composer-guidance">Enter to send <span aria-hidden="true">·</span> Shift + Enter for a new line</span>
        <button aria-label="Send message" className="send-button" disabled={!draft.trim()} type="submit">
          <span>Send</span><span aria-hidden="true">↑</span>
        </button>
      </div>
    </form>
  );
}
