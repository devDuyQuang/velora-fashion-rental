import React, { useEffect, useState } from "react";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CircleHelp,
  ChevronDown,
  CreditCard,
  Droplets,
  HeartHandshake,
  MapPin,
  Recycle,
  RefreshCcw,
  ScrollText,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Wind,
} from "lucide-react";

export const supportTabs = [
  { id: "how-to-rent", label: "How to Rent", icon: HeartHandshake },
  { id: "faq", label: "Frequently Asked Questions", icon: CircleHelp },
  { id: "returns", label: "Returns & Exchanges", icon: RefreshCcw },
  { id: "circular", label: "Circular Fashion", icon: Recycle },
  { id: "terms", label: "Terms of Use", icon: ScrollText },
  { id: "payments", label: "Payment Methods", icon: CreditCard },
  { id: "about", label: "About Us", icon: Sparkles },
  { id: "kol-community", label: "KOL Community", icon: UsersRound },
  { id: "truesteam", label: "TrueSteam Sanitization", icon: Wind },
  { id: "privacy", label: "Privacy Policy", icon: ShieldCheck },
  { id: "careers", label: "Careers", icon: BriefcaseBusiness },
  { id: "contact", label: "Contact Us", icon: MapPin },
];

export const supportHref = (id) => `#/support/${id}`;

function ArticleHeader({ eyebrow, title, description }) {
  return (
    <header className="support-article-header">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function RentalGuide() {
 return <><ArticleHeader eyebrow="RENT WITH VELORA" title="How to Rent" description="Choose your look, try it on with AI, and book flexible rental dates for your event." /><ol className="support-steps">
 <li><b>Choose a design &amp; try it on with AI</b><span>Filter by occasion, style and size (S/M/L), view real-time availability and preview your look with AI Virtual Try-On.</span></li>
 <li><b>Book your rental (first payment)</b><span>Choose your delivery date and a 1-day, 3-day or monthly membership rental, then pay 50% of the rental fee to reserve your outfit.</span></li>
 <li><b>Receive your outfit (second payment)</b><span>Before delivery, complete the remaining 50% rental fee + 50% retail value deposit (along with a photo of your Citizen ID / CCCD). Your outfit is sanitized with TrueSteam, sealed with a hygiene tag, and delivered right to your door.</span></li>
 <li><b>Return &amp; receive your deposit</b><span>Return the outfit on time, in its original condition and with all accessories to receive 100% of your deposit within 3 business days after quality control.</span></li></ol></>;
}
function FAQ() {
 const questions = [
 ["What rental plans does VELORA offer?", "Choose a 1-day express rental, a standard 3-day rental, longer rentals, monthly Basic or Pro Membership, or B2B group packages."],
 ["Can I exchange an item if it does not fit?", "Yes. We offer one free size or style exchange within 2 hours of delivery, provided the hygiene seal is intact."],
 ["When is my deposit refunded?", "The deposit of 50% of the retail price is fully refunded within 3 business days after the item is returned and passes quality control."],
 ["Do I need to clean my outfit before returning it?", "No. VELORA handles six-step TrueSteam sanitization after every rental."],
 ];
 return <><ArticleHeader eyebrow="QUESTIONS & ANSWERS" title="Frequently Asked Questions" description="Everything you need to know before renting with VELORA CLOSET." /><div className="support-accordion">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></>;
}
function Returns() { return <><ArticleHeader eyebrow="SIZE EXCHANGES & DEPOSITS" title="Returns & Exchanges" /><div className="support-copy"><h2>Size or style exchange</h2><p>Contact customer care within 2 hours of delivery if the item does not fit or has a defect. It must be unworn, with the hygiene seal intact and free of makeup or odors.</p><h2>Returns</h2><p>Return on time with all accessories and in original condition. Any additional charges will be explained transparently.</p><h2>Deposit refund</h2><p>100% of the deposit is returned to the original payment method within 3 business days after quality control.</p></div></>; }
function CircularPolicy() { return <><ArticleHeader eyebrow="CIRCULAR FASHION" title="Circular Fashion" /><div className="support-copy"><h2>Extending the life of each piece</h2><p>Every design is inspected and cared for between rentals to support a longer useful life.</p><h2>Responsible care</h2><p>Items no longer suitable for rental are reviewed and directed to appropriate textile recycling.</p><h2>Overdue returns</h2><p>After 3 overdue days without a return or response to customer care, the agreement is settled, the full deposit retained and the account suspended.</p></div></>; }
function Terms() { return <><ArticleHeader eyebrow="SERVICE TERMS" title="Terms of Use" /><div className="support-copy"><h2>Order details &amp; identification</h2><p>Provide accurate information and complete electronic identity verification (eKYC) for new customers or Premium designs.</p><h2>Care of rented items</h2><p>Do not machine wash, use harsh detergents or alter the garment. Minor wear is covered; serious damage or loss is deducted from the deposit.</p><h2>Service updates</h2><p>Prices, delivery dates and terms may be updated and are displayed at the time of ordering.</p></div></>; }
function Payments() { return <><ArticleHeader eyebrow="FLEXIBLE PAYMENT" title="Payment Methods" description="Choose your preferred payment method at checkout." /><div className="support-cards"><article><CreditCard size={23}/><h2>QR Bank Transfer</h2><p>Payment details appear when you confirm your order.</p></article><article><BadgeCheck size={23}/><h2>MoMo Wallet</h2><p>Pay conveniently with your digital wallet.</p></article><article><HeartHandshake size={23}/><h2>Cash on Delivery</h2><p>Pay on delivery subject to the order terms.</p></article></div></>; }
function About() { return <><ArticleHeader eyebrow="VELORA CLOSET" title="About Us" description="An online fashion rental platform with AI Virtual Try-On." /><div className="support-copy"><h2>Beautiful moments, longer lives for fashion</h2><p>Discover curated looks for parties, graduation, dates and concept shoots, with real-time booking and TrueSteam sanitization.</p><h2>Community value</h2><p>Save 74%–81% compared with buying new while supporting sustainable circular fashion.</p><h2>Our address</h2><p>Dinh Bo Linh Street, Ward 26, Binh Thanh District, Ho Chi Minh City</p></div></>; }
function KOLCommunity() { return <><ArticleHeader eyebrow="CREATIVE COMMUNITY" title="KOL Community" description="The VELORA Creator &amp; Campus Ambassador program in Ho Chi Minh City." /><div className="support-copy"><p>Receive complimentary outfits for photoshoots and TikTok, early access to collections with AI Virtual Try-On, and exclusive codes for your audience.</p><p>Contact us about partnerships at <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>; }
function TrueSteam() { const steps = [[Droplets,"Inspect & sort"],[Sparkles,"Spot-clean with a bio-based solution"],[Wind,"Professional garment cleaning"],[ShieldCheck,"TrueSteam & UV sanitization"],[Wind,"Steam and store in a humidity-controlled wardrobe"],[BadgeCheck,"Quality control & hygiene seal"]]; return <><ArticleHeader eyebrow="GARMENT CARE" title="TrueSteam Sanitization" description="Our six-step process" /><div className="steam-steps">{steps.map(([Icon,title],index)=><article key={title}><div><Icon size={23}/></div><h2>{index+1}. {title}</h2></article>)}</div></>; }
function Privacy() { return <><ArticleHeader eyebrow="PERSONAL DATA" title="Privacy Policy" /><div className="support-copy"><p>We collect contact and delivery details, measurements for AI size suggestions, virtual try-on images and eKYC information.</p><p>We do not store payment card details; AI Virtual Try-On images are protected and data is not shared with third parties except for delivery.</p><p>To update or delete your data, contact <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>; }
function Careers() { return <><ArticleHeader eyebrow="JOIN VELORA" title="Careers" /><div className="support-copy"><p>We are hiring for Wardrobe Operations &amp; QC, managing inventory and garment quality. Apply at <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>; }
function Contact() { return <><ArticleHeader eyebrow="CONTACT VELORA" title="Contact Us" description="Get in touch for rental advice, partnerships or order support." /><div className="contact-grid"><article><MapPin size={23}/><h2>Our Address</h2><p>Dinh Bo Linh Street, Ward 26, Binh Thanh District, Ho Chi Minh City</p></article><article><HeartHandshake size={23}/><h2>Customer Care</h2><p><a href="tel:0798969040">079 896 9040</a><br/><a href="mailto:rental@velora.vn">rental@velora.vn</a></p></article></div></>; }

const content = {
  "how-to-rent": RentalGuide,
  faq: FAQ,
  returns: Returns,
  circular: CircularPolicy,
  terms: Terms,
  payments: Payments,
  about: About,
  "kol-community": KOLCommunity,
  truesteam: TrueSteam,
  privacy: Privacy,
  careers: Careers,
  contact: Contact,
};

export function SupportCenter({ initialTab = "how-to-rent" }) {
  const fallback = supportTabs.some((tab) => tab.id === initialTab) ? initialTab : "how-to-rent";
  const [active, setActive] = useState(fallback);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setActive(fallback); setMenuOpen(false); }, [fallback]);
  const ActiveContent = content[active];
  const selectedTab = supportTabs.find((tab) => tab.id === active);
  const SelectedIcon = selectedTab.icon;

  return <div className="support-page">
    <div className="page-banner support-banner"><p className="eyebrow">VELORA SUPPORT</p><h1>Support & Policies</h1><p>Everything you need for a seamless rental experience.</p></div>
    <section className="container section support-layout">
      <nav className={'support-tabs' + (menuOpen ? ' support-tabs-open' : '')} aria-label="Support categories">
        <button type="button" className="support-menu-toggle" aria-expanded={menuOpen} aria-controls="support-menu-items" onClick={() => setMenuOpen(!menuOpen)}><span className="support-menu-label">SUPPORT CATEGORIES</span><span className="support-menu-current"><SelectedIcon size={17}/><span>{selectedTab.label}</span><ChevronDown className="support-menu-chevron" size={18}/></span></button>
        <div id="support-menu-items" className="support-menu-items">
          {supportTabs.map(({ id, label, icon: Icon }) => <a href={supportHref(id)} className={id === active ? "active" : ""} aria-current={id === active ? "page" : undefined} key={id} onClick={() => { setActive(id); setMenuOpen(false); }}><Icon size={17}/><span>{label}</span></a>)}
        </div>
      </nav>
      <article className="support-content support-content-enter" key={active}><ActiveContent /></article>
    </section>
  </div>;
}
