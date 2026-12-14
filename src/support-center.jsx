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
  { id: "how-to-rent", label: "Cách thức thuê trang phục", icon: HeartHandshake },
  { id: "faq", label: "Câu hỏi thường gặp", icon: CircleHelp },
  { id: "returns", label: "Chính sách đổi trả", icon: RefreshCcw },
  { id: "circular", label: "Chính sách thanh lý", icon: Recycle },
  { id: "terms", label: "Điều khoản sử dụng", icon: ScrollText },
  { id: "payments", label: "Hình thức thanh toán", icon: CreditCard },
  { id: "about", label: "Giới thiệu Velora", icon: Sparkles },
  { id: "kol-community", label: "Cộng đồng KOL", icon: UsersRound },
  { id: "truesteam", label: "Quy trình giặt hấp TrueSteam", icon: Wind },
  { id: "privacy", label: "Chính sách bảo mật", icon: ShieldCheck },
  { id: "careers", label: "Tuyển dụng", icon: BriefcaseBusiness },
  { id: "contact", label: "Liên hệ", icon: MapPin },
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
 return <><ArticleHeader eyebrow="THUÊ CÙNG VELORA" title="Cách thức thuê trang phục" description="Chủ động chọn thiết kế, thử đồ với AI và đặt lịch thuê linh hoạt theo sự kiện của bạn." /><ol className="support-steps">
 <li><b>Chọn thiết kế &amp; thử AI</b><span>Lọc trang phục theo dịp, phong cách, kích cỡ (S/M/L), xem lịch trống theo thời gian thực và ướm thử phom dáng qua AI Virtual Try-On.</span></li>
 <li><b>Đặt lịch thuê (Đợt 1)</b><span>Chọn ngày nhận, gói thuê 1 ngày, 3 ngày (hoặc gói Hội viên tháng) và thanh toán trước 50% phí thuê để khóa lịch trang phục.</span></li>
 <li><b>Nhận trang phục (Đợt 2)</b><span>Trước khi giao hàng, hoàn tất 50% phí thuê còn lại + tiền cọc 50% giá bán lẻ. Trang phục được khử khuẩn TrueSteam, gắn tem niêm phong vệ sinh và giao tận nơi.</span></li>
 <li><b>Trả đồ &amp; hoàn cọc</b><span>Hoàn trả đúng hẹn, đủ phụ kiện và nguyên trạng để nhận lại 100% tiền cọc trong vòng 3 ngày làm việc sau kiểm định QC.</span></li></ol></>;
}

function FAQ() {
 const questions = [
 ["VELORA có những gói thuê nào?", "Linh hoạt thuê nhanh 1 ngày, gói tiêu chuẩn 3 ngày, thuê dài ngày, gói Hội viên tháng (Basic/Pro) và gói thuê nhóm B2B."],
 ["Đồ không vừa thì có thể đổi size không?", "Có. Bạn được hỗ trợ đổi size/mẫu miễn phí 1 lần trong vòng 2 tiếng kể từ lúc nhận hàng nếu trang phục còn nguyên tem niêm phong vệ sinh."],
 ["Tiền cọc được hoàn khi nào?", "Khoản cọc 50% giá bán lẻ được hoàn lại 100% trong vòng 3 ngày làm việc kể từ khi kho nhận lại đồ và kiểm định QC đạt chuẩn."],
 ["Tôi có cần tự giặt đồ trước khi trả không?", "Không. VELORA trực tiếp xử lý giặt hấp khử khuẩn TrueSteam 6 bước sau mỗi lượt thuê."],
 ];
 return <><ArticleHeader eyebrow="HỎI ĐÁP" title="Câu hỏi thường gặp" description="Các thông tin cần biết trước khi bạn đặt thuê trang phục tại VELORA CLOSET." /><div className="support-accordion">{questions.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></>;
}

function Returns() {
 return <><ArticleHeader eyebrow="ĐỔI SIZE & HOÀN CỌC" title="Chính sách đổi trả" /><div className="support-copy"><h2>Đổi size / mẫu</h2><p>Liên hệ CSKH trong vòng 2 tiếng kể từ lúc nhận hàng nếu chưa vừa hoặc lỗi kỹ thuật; sản phẩm cần còn nguyên tem niêm phong vệ sinh, chưa sử dụng, không bám mỹ phẩm/mùi lạ.</p><h2>Trả đồ</h2><p>Trả đúng ngày, đủ phụ kiện, giữ nguyên trạng; chi phí phát sinh đối chiếu minh bạch.</p><h2>Hoàn cọc</h2><p>Hoàn 100% về phương thức thanh toán ban đầu trong 3 ngày làm việc sau kiểm định QC.</p></div></>;
}

function CircularPolicy() {
 return <><ArticleHeader eyebrow="THỜI TRANG TUẦN HOÀN" title="Chính sách thanh lý" /><div className="support-copy"><h2>Tối ưu vòng đời sản phẩm (Velora Outlet)</h2><p>Khai thác số lượt thuê giới hạn, kiểm định, khử khuẩn lần cuối và mở bán ưu đãi tại Velora Outlet.</p><h2>Quy trình thanh lý minh bạch</h2><p>Chụp ảnh thực tế, công khai giá ưu đãi, phân loại độ mới; hàng không đạt chuẩn chuyển sang tái chế vải.</p><h2>Thanh lý khi quá hạn hoàn trả</h2><p>Sau 3 ngày quá hạn không hoàn trả/không phản hồi CSKH, đơn tự động chuyển sang thanh lý hợp đồng, khấu trừ toàn bộ tiền cọc và khóa tài khoản vi phạm.</p></div></>;
}

function Terms() {
 return <><ArticleHeader eyebrow="QUY ĐỊNH DỊCH VỤ" title="Điều khoản sử dụng" /><div className="support-copy"><h2>Thông tin đơn hàng &amp; định danh</h2><p>Cung cấp thông tin chính xác và xác thực định danh (eKYC) đối với khách mới hoặc dòng Premium.</p><h2>Trách nhiệm bảo quản</h2><p>Không tự ý giặt máy, dùng chất tẩy mạnh hoặc cắt sửa; hao mòn nhẹ hỗ trợ miễn phí, hư hỏng nặng/thất lạc khấu trừ vào tiền cọc.</p><h2>Quyền điều chỉnh dịch vụ</h2><p>Cập nhật bảng giá, lịch nhận trả, điều khoản công khai tại thời điểm đặt đơn.</p></div></>;
}

function Payments() {
  return <><ArticleHeader eyebrow="THANH TOÁN LINH HOẠT" title="Hình thức thanh toán" description="Chọn phương thức phù hợp khi hoàn tất đơn thuê hoặc đơn mua." /><div className="support-cards"><article><CreditCard size={23}/><h2>Chuyển khoản QR</h2><p>Thông tin thanh toán được hiển thị trong bước xác nhận đơn.</p></article><article><BadgeCheck size={23}/><h2>Ví MoMo</h2><p>Thanh toán gọn nhẹ qua ví điện tử.</p></article><article><HeartHandshake size={23}/><h2>COD</h2><p>Thanh toán khi nhận hàng theo điều kiện đơn hàng.</p></article></div></>;
}

function About() {
 return <><ArticleHeader eyebrow="VELORA CLOSET" title="Giới thiệu Velora" description="Nền tảng cho thuê thời trang trực tuyến tích hợp AI Virtual Try-On." /><div className="support-copy"><h2>Khoảnh khắc đẹp, vòng đời dài hơn</h2><p>Kết nối nhu cầu dự tiệc, kỷ yếu, hẹn hò, chụp concept với tủ đồ tuyển chọn, đặt lịch thời gian thực và khử khuẩn TrueSteam.</p><h2>Giá trị cộng đồng</h2><p>Tiết kiệm 74%–81% so với mua mới, thúc đẩy thời trang tuần hoàn bền vững.</p></div></>;
}

function KOLCommunity() {
 return <><ArticleHeader eyebrow="CỘNG ĐỒNG SÁNG TẠO" title="Cộng đồng KOL" description="Chương trình VELORA Creator &amp; Campus Ambassador tại TP.HCM." /><div className="support-copy"><p>Tài trợ trang phục miễn phí cho buổi chụp hình/quay TikTok, trải nghiệm sớm BST cùng AI Virtual Try-On và nhận mã ưu đãi riêng.</p><p>Liên hệ hợp tác qua email <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>;
}

function TrueSteam() {
 const steps = [[Droplets,"Kiểm tra & phân loại"],[Sparkles,"Xử lý điểm bẩn bằng dung dịch sinh học"],[Wind,"Giặt hấp chuyên dụng"],[ShieldCheck,"Khử khuẩn TrueSteam & tia UV"],[Wind,"Là hơi & bảo quản kho kiểm soát độ ẩm"],[BadgeCheck,"Kiểm định QC & gắn tem niêm phong vệ sinh"]];
 return <><ArticleHeader eyebrow="CHĂM SÓC TỦ ĐỒ" title="Quy trình giặt hấp TrueSteam" description="6 bước" /><div className="steam-steps">{steps.map(([Icon,title],index)=><article key={title}><div><Icon size={23}/></div><h2>{index+1}. {title}</h2></article>)}</div></>;
}

function Privacy() {
 return <><ArticleHeader eyebrow="DỮ LIỆU CÁ NHÂN" title="Chính sách bảo mật" /><div className="support-copy"><p>Thu thập thông tin liên hệ, giao nhận, số đo gợi ý size AI, ảnh thử đồ ảo và eKYC.</p><p>Cam kết không lưu thông tin thẻ thanh toán, bảo mật tuyệt đối ảnh AI Virtual Try-On, không chia sẻ cho bên thứ ba ngoài vận chuyển.</p><p>Liên hệ chỉnh sửa/xóa dữ liệu qua <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>;
}

function Careers() {
 return <><ArticleHeader eyebrow="GIA NHẬP VELORA" title="Tuyển dụng" /><div className="support-copy"><p>Tuyển dụng vị trí Vận hành tủ đồ &amp; QC (Quản lý xuất – nhập kho, kiểm định chất lượng trang phục), ứng tuyển qua <a href="mailto:hello@veloracloset.vn">hello@veloracloset.vn</a>.</p></div></>;
}

function Contact() {
  return <><ArticleHeader eyebrow="LIÊN HỆ VELORA" title="Chúng mình luôn sẵn sàng hỗ trợ" description="Kết nối để nhận tư vấn thuê đồ, hợp tác thương hiệu hoặc hỗ trợ đơn hàng." /><div className="contact-grid"><article><MapPin size={23}/><h2>Cửa hàng</h2><p>28 Nguyễn Thiệp, Phường Sài Gòn, TP. Hồ Chí Minh</p></article><article><HeartHandshake size={23}/><h2>Chăm sóc khách hàng</h2><p><a href="tel:0798969040">079 896 9040</a><br/><a href="mailto:rental@velora.vn">rental@velora.vn</a></p></article></div></>;
}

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
    <div className="page-banner support-banner"><p className="eyebrow">HỖ TRỢ VELORA</p><h1>Trung tâm Hỗ trợ & Chính sách</h1><p>Mọi thông tin để thuê đồ tự tin, thuận tiện và có trách nhiệm hơn.</p></div>
    <section className="container section support-layout">
      <nav className={'support-tabs' + (menuOpen ? ' support-tabs-open' : '')} aria-label="Danh mục hỗ trợ">
        <button type="button" className="support-menu-toggle" aria-expanded={menuOpen} aria-controls="support-menu-items" onClick={() => setMenuOpen(!menuOpen)}><span className="support-menu-label">DANH MỤC HỖ TRỢ</span><span className="support-menu-current"><SelectedIcon size={17}/><span>{selectedTab.label}</span><ChevronDown className="support-menu-chevron" size={18}/></span></button>
        <div id="support-menu-items" className="support-menu-items">
          {supportTabs.map(({ id, label, icon: Icon }) => <a href={supportHref(id)} className={id === active ? "active" : ""} aria-current={id === active ? "page" : undefined} key={id} onClick={() => { setActive(id); setMenuOpen(false); }}><Icon size={17}/><span>{label}</span></a>)}
        </div>
      </nav>
      <article className="support-content support-content-enter" key={active}><ActiveContent /></article>
    </section>
  </div>;
}
