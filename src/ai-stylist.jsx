import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { money, photo, products, recoverImage } from "./data.js";

const greeting = {
  id: "greeting",
  role: "stylist",
  text: "Chào bạn! Mình là AI Stylist của Velora. Bạn sắp đi tiệc, chụp ảnh hay sự kiện nào? Hãy chọn gợi ý bên dưới hoặc nhắn số đo để mình phối đồ chuẩn dáng nhé!",
};

const quickReplies = [
  "Tư vấn đầm dự tiệc cưới",
  "Gợi ý trang phục theo số đo & dáng người",
  "Chính sách thuê & Giặt hấp TrueSteam",
  "Ưu đãi dành riêng cho KOL / Hội viên",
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
    normalized.includes("cuoi") ||
    normalized.includes("dam du tiec") ||
    normalized.includes("du tiec")
  ) {
    return {
      text: "Cho tiệc cưới, mình gợi ý một thiết kế có phom dài thanh lịch. Chọn size theo vòng ngực là chính, Velora hỗ trợ ghi chú bóp eo hoặc lên lai miễn phí.",
      product: products.find((product) => product.id === 7),
    };
  }

  if (
    normalized.includes("so do") ||
    normalized.includes("dang nguoi") ||
    normalized.includes("chieu cao") ||
    normalized.includes("can nang") ||
    normalized.includes("size")
  ) {
    return {
      text: "Bạn cho mình chiều cao, cân nặng và số đo ngực – eo – hông nhé. Nếu chưa có đủ số đo, hãy chọn size theo vòng ngực, sau đó ghi chú điều chỉnh eo hoặc lai váy khi đặt thuê.",
    };
  }

  if (
    normalized.includes("chinh sach") ||
    normalized.includes("giat") ||
    normalized.includes("truesteam") ||
    normalized.includes("coc")
  ) {
    return {
      text: "Quy trình thuê gồm chọn đồ, chọn lịch nhận và gói thuê, nhận đồ đã giặt hấp TrueSteam, rồi trả đúng hẹn. Tiền cọc được hoàn 100% khi trang phục trả đúng hạn và nguyên trạng.",
    };
  }

  if (
    normalized.includes("kol") ||
    normalized.includes("hoi vien") ||
    normalized.includes("uu dai") ||
    normalized.includes("giam gia")
  ) {
    return {
      text: "Mã KOL50 giảm 50% phí thuê trong đơn thuê đầu tiên. Gói Basic Member có giá 399.000 ₫/tháng và Pro Member có giá 699.000 ₫/tháng; bạn có thể xem đầy đủ quyền lợi tại trang Gói hội viên.",
    };
  }

  return {
    text: "Mình có thể phối theo dịp, số đo và ngân sách. Bạn cho mình biết sự kiện, ngày cần đồ và phong cách bạn thích như thanh lịch, cá tính hay tối giản nhé.",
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
        <p>Thuê 3 ngày {money(product.rent * 3)}</p>
        <a href={`#/product/${product.id}/rent`}>Xem ngay</a>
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
      return Array.isArray(saved) && saved.length ? saved : [greeting];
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
    <aside ref={chatRef} className="stylist-widget" aria-label="AI Stylist Tư Vấn Trang Phục">
      {open && (
        <section className="stylist-panel" aria-label="Cuộc trò chuyện với AI Stylist">
          <header className="stylist-header">
            <div className="stylist-mark"><Sparkles size={18} /></div>
            <div>
              <h2>AI Stylist</h2>
              <p><span />Đang hoạt động</p>
            </div>
            <button type="button" className="stylist-close" aria-label="Đóng AI Stylist" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </header>
          <div className="stylist-feed" ref={feedRef} role="log" aria-live="polite" aria-label="Tin nhắn AI Stylist">
            {messages.map((message) => (
              <div className={`stylist-message ${message.role}`} key={message.id}>
                <p>{message.text}</p>
                <ProductSuggestion product={message.product} />
              </div>
            ))}
            {typing && <div className="stylist-message stylist typing" aria-label="AI Stylist đang nhập"><span /><span /><span /></div>}
          </div>
          <div className="stylist-quick" aria-label="Gợi ý nhanh">
            {quickReplies.map((label) => (
              <button key={label} type="button" disabled={typing} onClick={() => reply(label)}>{label}</button>
            ))}
          </div>
          <form className="stylist-composer" onSubmit={(event) => { event.preventDefault(); reply(input); }}>
            <label className="sr-only" htmlFor="stylist-question">Nhắn cho AI Stylist</label>
            <input id="stylist-question" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Nhắn số đo hoặc dịp của bạn..." autoComplete="off" />
            <button type="submit" aria-label="Gửi tin nhắn" disabled={!input.trim() || typing}><Send size={18} /></button>
          </form>
        </section>
      )}
      <button type="button" className="stylist-launcher" aria-label={open ? "Đóng AI Stylist" : "Mở AI Stylist Tư Vấn Trang Phục"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={23} /> : <Bot size={24} />}
        <span className="stylist-presence" aria-label="Đang hoạt động" />
      </button>
    </aside>
  );
}
