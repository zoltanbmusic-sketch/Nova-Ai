"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; text: string };

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: "Szia! NOVA vagyok. Miben segíthetek?" }
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy]);

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, text }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-16) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Hiba történt.");
      setMessages([...next, { role: "assistant", text: data.text }]);
    } catch (err) {
      setMessages([...next, { role: "assistant", text: err instanceof Error ? err.message : "Nem sikerült kapcsolódni." }]);
    } finally { setBusy(false); }
  }

  function speak(text: string) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  }

  function listen() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("A hangfelismerés ebben a böngészőben nem támogatott."); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = "hu-HU";
    recognition.onresult = (event: any) => setInput(event.results[0][0].transcript);
    recognition.start();
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brandMark">✦</span><span>NOVA<span className="muted"> AI</span></span></div>
        <button className="newChat" onClick={() => setMessages([{ role: "assistant", text: "Új beszélgetés indult. Miben segíthetek?" }])}>＋ Új beszélgetés</button>
        <div className="sideLabel">ASSZISZTENS</div>
        <div className="sideItem active">✧　Beszélgetés</div>
        <div className="sideItem">◷　Előzmények</div>
        <div className="sideItem">⚙　Beállítások</div>
        <div className="sideBottom"><span className="statusDot" /> NOVA online felület</div>
      </aside>
      <section className="main">
        <header className="topbar"><div><span className="onlineDot" /> NOVA AI <span className="modelTag">AI ASSZISZTENS</span></div><div className="avatar">N</div></header>
        <div className="conversation">
          <div className="welcome"><div className="orb">✦</div><h1>Miben segíthetek <span>ma?</span></h1><p>Kérdezz bármit. Gondolkodjunk együtt.</p></div>
          <div className="messages">
            {messages.map((m, i) => <div className={`message ${m.role}`} key={i}>
              <div className="messageAvatar">{m.role === "assistant" ? "✦" : "Te"}</div>
              <div className="bubble"><div className="roleName">{m.role === "assistant" ? "NOVA" : "TE"}</div><div className="messageText">{m.text}</div>
              {m.role === "assistant" && i > 0 && <button className="speak" onClick={() => speak(m.text)}>🔊 Felolvasás</button>}</div>
            </div>)}
            {busy && <div className="typing"><span/> <span/> <span/> NOVA gondolkodik…</div>}
            <div ref={endRef} />
          </div>
        </div>
        <form className="composer" onSubmit={send}>
          <button type="button" className="toolButton" title="Hangbevitel" onClick={listen}>🎙</button>
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="Írd ide az üzenetedet…" aria-label="Üzenet" />
          <span className="enterHint">Enter ↵</span>
          <button className="sendButton" disabled={busy || !input.trim()} aria-label="Küldés">↑</button>
        </form>
        <div className="footnote">A NOVA AI válaszai pontatlanok lehetnek. Fontos döntéseknél ellenőrizd az információkat.</div>
      </section>
    </main>
  );
}
