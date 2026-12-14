import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { money, photo, products, recoverImage } from "./data.js";

const greeting = {
  id: "greeting",
  role: "stylist",
  text: "Hello! I’m Velora’s AI Stylist. Are you dressing for a party, photoshoot or special event? Choose a suggestion below or share your measurements for a tailored recommendation!",
};

const quickReplies = [
  "Find a wedding guest dress",
  "Recommend a look for my measurements",
  "Rental policy & TrueSteam care",
  "KOL & membership offers",
];

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function chooseReply(question) {
  const normalized = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replaceAll("đ", "d");

  if (
    normalized.includes("wedding") ||
    normalized.includes("party dress") ||
    normalized.includes("cuoi") ||
    normalized.includes("dam du tiec") ||
    normalized.includes("du tiec")
  ) {
    return {
      text: "For a wedding, consider an elegant long silhouette. Choose your size using the size guide and your bust measurement.",
      product: products.find((product) => product.id === 7),
    };
  }

  if (
    normalized.includes("measurement") ||
    normalized.includes("height") ||
    normalized.includes("weight") ||
    normalized.includes("so do") ||
    normalized.includes("dang nguoi") ||
    normalized.includes("chieu cao") ||
    normalized.includes("can nang") ||
    normalized.includes("size")
  ) {
    return {
      text: "Please share your height, weight and bust, waist and hip measurements. If you do not have all your measurements, choose by bust size and consult our size guide.",
    };
  }

  if (
    normalized.includes("policy") ||
    normalized.includes("rental") ||
    normalized.includes("cleaning") ||
    normalized.includes("chinh sach") ||
    normalized.includes("giat") ||
    normalized.includes("truesteam") ||
    normalized.includes("coc")
  ) {
    return {
      text: "Choose a look and rental dates, receive your TrueSteam-cleaned outfit, then return it on time. Your deposit is fully refundable when the outfit is returned on time and in its original condition.",
    };
  }

  if (
    normalized.includes("membership") ||
    normalized.includes("offer") ||
    normalized.includes("kol") ||
    normalized.includes("hoi vien") ||
    normalized.includes("uu dai") ||
    normalized.includes("giam gia")
  ) {
    return {
      text: "KOL50 offers 50% off your first rental. Basic Membership is 399,000 VND/month and Pro Membership is 699,000 VND/month. See the Membership page for full benefits.",
    };
  }

  return {
    text: "I can suggest looks for your occasion, measurements and budget. Tell me about your event, date and preferred style.",
  };
}

function ProductSuggestion({ product }) {
  if (!product) return null;

  return (
    <article className="stylist-product">
      <img src={photo(product.image)} alt={product.subtitle} onError={recoverImage} />
      <div>
        <small>{product.brand}</small>
        <h3>{product.name}</h3>
        <p>3-day rental {money(product.rent * 3)}</p>
        <a href={`#/product/${product.id}/rent`}>View Now</a>
      </div>
    </article>
  );
}

export function AIStylist() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("velora.stylist.messages"));
      return Array.isArray(saved) && saved.length ? saved.map(message => message.id === "greeting" ? greeting : message) : [greeting];
    } catch {
      return [greeting];
    }
  });
  const chatRef = useRef(null);
  const feedRef = useRef(null);
  const replyTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem("velora.stylist.messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (open) feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight });
  }, [messages, open, typing]);

  useEffect(() => {
    if (!open) return undefined;
    const closeWhenOutside = (event) => {
      if (chatRef.current && !chatRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", closeWhenOutside);
    document.addEventListener("touchstart", closeWhenOutside);
    return () => {
      document.removeEventListener("mousedown", closeWhenOutside);
      document.removeEventListener("touchstart", closeWhenOutside);
    };
  }, [open]);

  useEffect(
    () => () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    },
    [],
  );

  const reply = (question) => {
    const text = question.trim();
    if (!text || typing) return;

    setMessages((current) => [
      ...current,
      { id: createId(), role: "guest", text },
    ]);
    setInput("");
    setTyping(true);
    replyTimer.current = setTimeout(() => {
      const answer = chooseReply(text);
      setMessages((current) => [
        ...current,
        { id: createId(), role: "stylist", ...answer },
      ]);
      setTyping(false);
    }, 650);
  };

  return (
    <aside ref={chatRef} className="stylist-widget" aria-label="AI Fashion Assistant">
      {open && (
        <section className="stylist-panel" aria-label="AI Stylist conversation">
          <header className="stylist-header">
            <div className="stylist-mark"><Sparkles size={18} /></div>
            <div>
              <h2>AI Stylist</h2>
              <p><span />Online</p>
            </div>
            <button type="button" className="stylist-close" aria-label="Close AI Stylist" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </header>
          <div className="stylist-feed" ref={feedRef} role="log" aria-live="polite" aria-label="AI Stylist messages">
            {messages.map((message) => (
              <div className={`stylist-message ${message.role}`} key={message.id}>
                <p>{message.text}</p>
                <ProductSuggestion product={message.product} />
              </div>
            ))}
            {typing && <div className="stylist-message stylist typing" aria-label="AI Stylist is typing"><span /><span /><span /></div>}
          </div>
          <div className="stylist-quick" aria-label="Quick replies">
            {quickReplies.map((label) => (
              <button key={label} type="button" disabled={typing} onClick={() => reply(label)}>{label}</button>
            ))}
          </div>
          <form className="stylist-composer" onSubmit={(event) => { event.preventDefault(); reply(input); }}>
            <label className="sr-only" htmlFor="stylist-question">Message AI Stylist</label>
            <input id="stylist-question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Share your measurements or occasion..." autoComplete="off" />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}><Send size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" className="stylist-launcher" aria-label={open ? "Close AI Stylist" : "Open AI Fashion Assistant"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={23} /> : <Bot size={24} />}
        <span className="stylist-presence" aria-label="Online" />
      </button>
    </aside>
  );
}
