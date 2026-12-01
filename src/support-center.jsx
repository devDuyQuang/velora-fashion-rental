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
  return (
    <>
      <ArticleHeader
        eyebrow="THUÊ CÙNG VELORA"
        title="Cách thức thuê trang phục"
        description="Chủ động chọn thiết kế, thời gian nhận và gói thuê phù hợp với lịch trình của bạn."
      />
      <ol className="support-steps">
        <li><b>Chọn thiết kế</b><span>Lọc theo dịp, kích cỡ và phong cách, sau đó xem số đo tham khảo.</span></li>
        <li><b>Chọn lịch thuê</b><span>Chọn ngày nhận, gói 3, 5 hoặc 7 ngày và ghi chú chỉnh sửa số đo nếu cần.</span></li>
        <li><b>Nhận trang phục</b><span>Trang phục đã được kiểm tra, giặt hấp và bàn giao theo địa chỉ bạn đăng ký.</span></li>
        <li><b>Trả đồ & hoàn cọc</b><span>Trả đúng hẹn, đủ phụ kiện và nguyên trạng để nhận lại 100% tiền cọc.</span></li>
      </ol>
    </>
  );
}

function FAQ() {
  const questions = [
    ["Tôi có thể thuê trong ngày không?", "Bạn có thể chọn ngày hôm nay khi đặt thuê. Hãy gọi hotline để Velora xác nhận lịch giao phù hợp."],
    ["Đồ không vừa thì có thể đổi size không?", "Liên hệ ngay sau khi nhận đồ. Velora hỗ trợ đổi sang size còn sẵn và xác nhận lịch giao lại trước khi đổi."],
    ["Tiền cọc được hoàn khi nào?", "Sau khi Velora nhận lại, kiểm tra trang phục và phụ kiện, tiền cọc sẽ được hoàn theo thông tin thanh toán của đơn."],
    ["KOL50 giảm những khoản nào?", "KOL50 giảm 50% phí thuê ở đơn thuê đầu tiên. Tiền cọc thế chân và sản phẩm mua được tính riêng."],
  ];
  return (
    <>
      <ArticleHeader eyebrow="HỎI ĐÁP" title="Câu hỏi thường gặp" description="Các thông tin cần biết trước khi bạn đặt thuê hoặc mua thiết kế tại Velora." />
      <div className="support-accordion">
        {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
    </>
  );
}

function Returns() {
  return <><ArticleHeader eyebrow="ĐỔI SIZE & HOÀN CỌC" title="Chính sách đổi trả" description="Velora hỗ trợ trải nghiệm vừa vặn và minh bạch trong suốt thời gian thuê." /><div className="support-copy"><h2>Đổi size</h2><p>Vui lòng liên hệ trong ngày nhận đồ nếu trang phục chưa vừa. Velora kiểm tra tồn kho, giữ size mới và xác nhận phương án giao lại.</p><h2>Trả đồ</h2><p>Trả đúng ngày trên đơn, đủ phụ kiện đi kèm và giữ nguyên trạng. Phí phát sinh chỉ được thông báo sau khi kiểm tra tình trạng thực tế.</p><h2>Hoàn cọc</h2><p>100% tiền cọc được hoàn khi đồ được trả đúng hạn, nguyên trạng và đầy đủ phụ kiện.</p></div></>;
}

function CircularPolicy() {
  return <><ArticleHeader eyebrow="THỜI TRANG TUẦN HOÀN" title="Chính sách thanh lý" description="Mô hình thanh lý giúp các thiết kế chất lượng được kéo dài vòng đời và tiếp cận khách hàng mới." /><div className="impact-callout"><Recycle size={28}/><div><h2>Tối ưu vòng đời sản phẩm</h2><p>Sau chu kỳ cho thuê, mỗi thiết kế được kiểm tra chất lượng, làm sạch và đưa vào danh mục Outlet khi phù hợp. Khách hàng có thêm lựa chọn giá tốt, còn trang phục tiếp tục được sử dụng có trách nhiệm.</p></div></div><div className="support-copy"><h2>Quy trình thanh lý</h2><p>Velora rà soát tình trạng, chụp lại ảnh thực tế, công khai giá thanh lý và phân loại rõ các dấu hiệu sử dụng. Sản phẩm không đạt tiêu chuẩn tiếp tục sử dụng sẽ được chuyển sang kênh tái chế phù hợp.</p><h2>Với đối tác ký gửi</h2><p>Thiết kế được thống nhất phương án thanh lý trước khi niêm yết, đồng thời đi kèm báo cáo doanh thu minh bạch theo từng sản phẩm.</p></div></>;
}

function Terms() {
  return <><ArticleHeader eyebrow="QUY ĐỊNH DỊCH VỤ" title="Điều khoản sử dụng" description="Các nguyên tắc chung khi truy cập và sử dụng dịch vụ Velora Closet." /><div className="support-copy"><h2>Thông tin đơn hàng</h2><p>Khách hàng cung cấp thông tin liên hệ chính xác để Velora xác nhận đơn, lịch giao nhận và hỗ trợ đổi size.</p><h2>Trách nhiệm bảo quản</h2><p>Trong kỳ thuê, khách hàng bảo quản trang phục và phụ kiện đi kèm. Mọi hư hỏng, thất lạc được trao đổi minh bạch theo tình trạng thực tế.</p><h2>Quyền điều chỉnh dịch vụ</h2><p>Velora có thể cập nhật giá, lịch nhận trả và điều khoản để phù hợp với vận hành. Các thay đổi sẽ được hiển thị tại thời điểm đặt đơn.</p></div></>;
}

function Payments() {
  return <><ArticleHeader eyebrow="THANH TOÁN LINH HOẠT" title="Hình thức thanh toán" description="Chọn phương thức phù hợp khi hoàn tất đơn thuê hoặc đơn mua." /><div className="support-cards"><article><CreditCard size={23}/><h2>Chuyển khoản QR</h2><p>Thông tin thanh toán được hiển thị trong bước xác nhận đơn.</p></article><article><BadgeCheck size={23}/><h2>Ví MoMo</h2><p>Thanh toán gọn nhẹ qua ví điện tử.</p></article><article><HeartHandshake size={23}/><h2>COD</h2><p>Thanh toán khi nhận hàng theo điều kiện đơn hàng.</p></article></div></>;
}

function About() {
  return <><ArticleHeader eyebrow="VELORA CLOSET" title="Giới thiệu Velora" description="Nền tảng thuê, mua và ký gửi trang phục thiết kế cho những khoảnh khắc đáng nhớ." /><div className="support-copy"><h2>Khoảnh khắc đẹp, vòng đời dài hơn</h2><p>Velora kết nối khách hàng cần trang phục cho dịp đặc biệt với tủ đồ thiết kế được tuyển chọn, chăm sóc và luân phiên có trách nhiệm.</p><h2>Giá trị cho khách hàng & đối tác</h2><p>Khách hàng tiếp cận nhiều phong cách với chi phí hợp lý. Đối tác có thêm một kênh doanh thu từ các thiết kế được chăm sóc bài bản.</p></div></>;
}

function KOLCommunity() {
  return <><ArticleHeader eyebrow="CỘNG ĐỒNG SÁNG TẠO" title="Cộng đồng KOL" description="Nơi các KOL, stylist và local brand cùng tạo nên những câu chuyện thời trang mới." /><div className="support-copy"><h2>Chia sẻ gu thẩm mỹ</h2><p>KOL có thể chọn set đồ theo concept, chia sẻ link gợi ý cho cộng đồng và giới thiệu mã ưu đãi dành cho người theo dõi.</p><h2>Hợp tác cùng Velora</h2><p>Gửi portfolio hoặc thông tin thương hiệu qua biểu mẫu Đối tác. Velora phản hồi phương án hợp tác phù hợp với từng chiến dịch.</p></div></>;
}

function TrueSteam() {
  const steps = [[Droplets,"Kiểm tra & phân loại","Ghi nhận tình trạng, chất liệu và hướng dẫn chăm sóc của từng thiết kế."],[Wind,"Giặt hấp TrueSteam","Làm sạch theo chất liệu, khử khuẩn và giữ sự tươi mới cho trang phục."],[Sparkles,"Hoàn thiện phom dáng","Hấp định hình, xử lý chi tiết và kiểm tra phụ kiện đi kèm."],[BadgeCheck,"Đóng gói bàn giao","Kiểm tra lần cuối trước khi trang phục được giao đến khách hàng."]];
  return <><ArticleHeader eyebrow="CHĂM SÓC TỦ ĐỒ" title="Quy trình giặt hấp TrueSteam" description="Bốn bước chuẩn bị trước khi mỗi thiết kế được bàn giao cho khách hàng tiếp theo." /><div className="steam-steps">{steps.map(([Icon,title,text])=><article key={title}><div><Icon size={23}/></div><h2>{title}</h2><p>{text}</p></article>)}</div></>;
}

function Privacy() {
  return <><ArticleHeader eyebrow="DỮ LIỆU CÁ NHÂN" title="Chính sách bảo mật" description="Velora tôn trọng và bảo vệ thông tin bạn cung cấp trong quá trình sử dụng dịch vụ." /><div className="support-copy"><h2>Thông tin được thu thập</h2><p>Thông tin liên hệ, địa chỉ nhận đồ, ghi chú số đo và lịch sử đơn hàng được dùng để vận hành và hỗ trợ đơn của bạn.</p><h2>Cách sử dụng</h2><p>Thông tin được dùng cho xác nhận đơn, giao nhận, đổi size và chăm sóc khách hàng. Velora chỉ sử dụng thông tin trong phạm vi cần thiết để phục vụ đơn hàng.</p><h2>Quyền của bạn</h2><p>Bạn có thể yêu cầu cập nhật thông tin trong đơn và nhận hỗ trợ từ đội ngũ chăm sóc khách hàng khi cần.</p></div></>;
}

function Careers() {
  return <><ArticleHeader eyebrow="GIA NHẬP VELORA" title="Tuyển dụng" description="Velora tìm kiếm những người yêu thời trang, dịch vụ và mô hình tuần hoàn." /><div className="support-cards"><article><BriefcaseBusiness size={23}/><h2>Vận hành tủ đồ</h2><p>Chăm sóc chất lượng thiết kế và lịch giao nhận.</p></article><article><Sparkles size={23}/><h2>Stylist & nội dung</h2><p>Tạo cảm hứng phối đồ cho cộng đồng Velora.</p></article><article><UsersRound size={23}/><h2>Đối tác & cộng đồng</h2><p>Phát triển mạng lưới KOL và local brand.</p></article></div><p className="support-note">Gửi thông tin qua mục Liên hệ để nhận hướng dẫn ứng tuyển.</p></>;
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
