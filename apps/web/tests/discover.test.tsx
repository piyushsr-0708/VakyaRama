import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { DiscoverWorkspace } from "@/components/discover/discover-workspace";
import { EvidencePanel } from "@/components/discover/evidence-panel";
import { modules } from "@/lib/modules";

describe("Discover source selection", () => {
  it("starts with all three source editions selected", () => {
    render(<DiscoverWorkspace />);

    expect(screen.getByRole("checkbox", { name: /all available sources/i })).toBeChecked();
    expect(screen.getByText("3 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /valmiki ramayana.*iit kanpur edition/i })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /valmiki ramayana.*valmikiramayan\.net edition/i })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: /ramcharitmanas.*iit kanpur edition/i })).toBeChecked();
  });

  it("allows an individual edition or all available sources", async () => {
    const user = userEvent.setup();
    render(<DiscoverWorkspace />);

    await user.click(screen.getByRole("checkbox", { name: /valmiki ramayana.*iit kanpur edition/i }));
    expect(screen.getByText("2 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /all available sources/i })).not.toBeChecked();

    await user.click(screen.getByRole("checkbox", { name: /all available sources/i }));
    expect(screen.getByText("3 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /all available sources/i })).toBeChecked();

    await user.click(screen.getByRole("checkbox", { name: /all available sources/i }));
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    expect(screen.getByRole("checkbox", { name: /all available sources/i })).not.toBeChecked();
  });

  it("keeps at least one source selected", async () => {
    const user = userEvent.setup();
    render(<DiscoverWorkspace />);

    for (const source of screen.getAllByRole("checkbox").slice(1, 3)) {
      await user.click(source);
    }
    const selectedSource = screen.getAllByRole("checkbox").slice(1).find((source) => (source as HTMLInputElement).checked);
    expect(selectedSource).toBeTruthy();
    expect(selectedSource).toBeDisabled();
  });
});

describe("Discover conversation", () => {
  it("adds the submitted message and a disconnected-service notice", async () => {
    const user = userEvent.setup();
    render(<DiscoverWorkspace />);

    await user.type(screen.getByRole("textbox", { name: /your question/i }), "A question for Discover");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    const conversation = screen.getByRole("log", { name: /conversation messages/i });
    expect(within(conversation).getByText("A question for Discover")).toBeInTheDocument();
    expect(within(conversation).getByText(/AI response generation is not connected yet/i)).toBeInTheDocument();
    expect(within(conversation).getByText(/Valmiki Ramayana · IIT Kanpur edition/i)).toBeInTheDocument();
    expect(within(conversation).getByText(/Ramcharitmanas · IIT Kanpur edition/i)).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: /your question/i })).toHaveValue("");
  });

  it("does not submit an empty or whitespace-only message", async () => {
    const user = userEvent.setup();
    render(<DiscoverWorkspace />);

    const input = screen.getByRole("textbox", { name: /your question/i });
    const send = screen.getByRole("button", { name: /send message/i });
    expect(send).toBeDisabled();

    await user.type(input, "   ");
    expect(send).toBeDisabled();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });

  it("uses Enter to send and preserves Shift+Enter as a newline", () => {
    render(<DiscoverWorkspace />);

    const input = screen.getByRole("textbox", { name: /your question/i });
    fireEvent.change(input, { target: { value: "First line" } });
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
    expect(screen.queryByRole("article")).not.toBeInTheDocument();

    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByText("First line")).toBeInTheDocument();
    expect(screen.getByText(/AI response generation is not connected yet/i)).toBeInTheDocument();
  });
});

describe("Source evidence panel", () => {
  it("shows an honest empty state and planned provenance fields", () => {
    render(<EvidencePanel />);

    expect(screen.getByRole("status")).toHaveTextContent(/knowledge retrieval service is connected/i);
    for (const field of ["Source work and edition", "Kanda", "Sarga or other reference", "Verse reference", "Supporting passage", "Translation"]) {
      expect(screen.getByText(field)).toBeInTheDocument();
    }
    expect(screen.getAllByText(/not available yet/i)).toHaveLength(6);
    expect(screen.queryByText(/Uttara|Sarga \d|Verse \d/i)).not.toBeInTheDocument();
  });
});

describe("Existing module destinations", () => {
  it("keeps all four dashboard module destinations defined", () => {
    expect(modules.map(({ href }) => href)).toEqual([
      "/discover",
      "/explorer",
      "/quest",
      "/animate",
    ]);
  });
});
