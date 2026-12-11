import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, Trash2, X } from "lucide-react";
import "./chatbot.css";

const starterMessages = [
  { role: "assistant", content: "Hi! Ask me about Tharun's experience, skills, education, certifications, or projects." }
];

function formatInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderAnswer(content) {
  const lines = content
    .replace(/\r/g, "")
    .replace(/[ \t]+\*\s+(?=\*\*[^*]+(?::\*\*|\*\*:))/g, "\n- ")
    .split("\n");
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length) {
      blocks.push(
        <ul key={`list-${blocks.length}`}>
          {listItems.map((item, index) => <li key={index}>{formatInline(item)}</li>)}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      flushList();
      return;
    }

    const listMatch = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);
    if (listMatch) {
      listItems.push(listMatch[1]);
      return;
    }

    flushList();
    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    const boldHeadingMatch = line.match(/^\*\*([^*]+)\*\*$/);
    if (headingMatch || boldHeadingMatch) {
      blocks.push(
        <h4 key={`heading-${blocks.length}`}>
          {formatInline((headingMatch || boldHeadingMatch)[1])}
        </h4>
      );
    } else {
      blocks.push(<p key={`paragraph-${blocks.length}`}>{formatInline(line)}</p>);
    }
  });

  flushList();
  return blocks;
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(starterMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;

    const nextMessages = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.filter((message) => message.role !== "system").slice(-8)
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to answer right now.");
      setMessages((current) => [...current, { role: "assistant", content: data.answer }]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`chatbot ${open ? "open" : ""}`}>
      {open && (
        <section className="chatbot-panel" aria-label="Resume chatbot">
          <header className="chatbot-header">
            <div className="chatbot-title"><span><Bot size={17}/></span><div><strong>Ask Tharun AI</strong><small>Grounded in resume data</small></div></div>
            <div className="chatbot-header-actions">
              <button type="button" onClick={() => { setMessages(starterMessages); setError(""); }} aria-label="Clear chat"><Trash2 size={15}/></button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><X size={17}/></button>
            </div>
          </header>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                {message.role === "assistant" && <span className="chat-avatar"><Bot size={13}/></span>}
                {message.role === "assistant"
                  ? <div className="chat-answer">{renderAnswer(message.content)}</div>
                  : <p>{message.content}</p>}
              </div>
            ))}
            {loading && <div className="chat-message assistant"><span className="chat-avatar"><Bot size={13}/></span><p className="chat-loading"><i/><i/><i/></p></div>}
            {error && <p className="chat-error">{error}</p>}
            <div ref={endRef}/>
          </div>
          <form className="chatbot-form" onSubmit={sendMessage}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask about skills or experience..." aria-label="Chat question"/>
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message"><Send size={16}/></button>
          </form>
        </section>
      )}
      <button className="chatbot-toggle" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? "Close resume chatbot" : "Open resume chatbot"}>
        {open ? <X size={20}/> : <MessageCircle size={21}/>}
        {!open && <span>Ask about my resume</span>}
      </button>
    </div>
  );
}
