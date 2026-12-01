export const categories = ['Váy dạ hội', 'Đầm dự tiệc', 'Áo dài', 'Vest/Suit', 'Váy công sở', 'Đồ đi biển', 'Túi xách', 'Trang sức', 'Giày']
export const occasions = ['Tiệc cưới', 'Prom/Kỷ yếu', 'Chụp ảnh Lookbook', 'Công sở cao cấp', 'Du lịch']
export const sizes = ['XS', 'S', 'M', 'L', 'XL']
export const photo = (index, detail = false) => typeof index === 'string' ? `/images/${index}` : index > 1000 ? `/images/pexels-${index}.jpg` : `/images/${index}${detail && index < 6 ? '-detail' : ''}.jpg`
const entries = [
 // Ảnh lookbook tạo bằng công cụ tạo ảnh OpenAI dành riêng cho prototype VELORA.
 ['Ánh Ngà','Đầm satin champagne tay dài',1,150000,1490000,'VELORA Studio','Champagne',[0,1,2],'velora-look-01.png','Satin ánh nhẹ'],
 ['Hồng Vân','Đầm midi xếp ly hồng trầm',1,140000,1390000,'VELORA Studio','Hồng',[0,1,2],'velora-look-02.jpg','Vải xếp ly mềm mại'],
 ['Dạ Khúc','Đầm midi đen tay dài',1,140000,1390000,'VELORA Studio','Đen',[0,1,2],'velora-look-03.jpg','Vải mềm rủ'],
 ['Kim Sa','Đầm dài champagne tay phồng',0,180000,1890000,'VELORA Atelier','Champagne',[0,1,2],'velora-look-04.jpg','Satin ánh nhẹ'],
 ['Thanh Lịch','Bộ vest nữ trắng kem',3,160000,1590000,'VELORA Atelier','Be',[2,3],'velora-look-05.jpg','Vải may vest'],
 ['Tử Yên','Đầm midi tím tay dài',1,145000,1450000,'VELORA Studio','Tím',[0,1,2],'velora-look-06.jpg','Vải mềm rủ'],
 ['Lam Vân','Đầm dài xanh nhạt xếp nếp',0,175000,1790000,'VELORA Atelier','Xanh',[0,1,2],'velora-look-07.jpg','Vải rủ mềm'],
 ['Hồng Ngọc','Đầm dạ hội đỏ đô tay dài',0,185000,1950000,'VELORA Atelier','Đỏ',[0,1,2],'velora-look-08.jpg','Vải rủ mềm'],
 ['Mộc Trà','Bộ vest nữ xanh rêu',3,155000,1590000,'VELORA Atelier','Xanh',[2,3],'velora-look-09.jpg','Vải may vest'],
 ['Bạch Mai','Đầm dài trắng tối giản',0,165000,1690000,'VELORA Atelier','Trắng',[0,1,2],'velora-look-10.jpg','Vải mềm rủ'],
 ['An Nhiên','Đầm midi xếp ly màu be',1,135000,1390000,'VELORA Studio','Be',[0,2,4],'velora-look-11.jpg','Vải xếp ly'],
 ['Hoa Mây','Đầm dài hoa hồng tay dài',1,140000,1450000,'VELORA Studio','Hồng',[0,2,4],'velora-look-12.jpg','Vải in hoa mềm'],
 ['Minh Nguyệt','Đầm midi đen cổ cao',1,135000,1390000,'VELORA Studio','Đen',[0,2,3],'velora-look-13.jpg','Vải mềm'],
 ['Ánh Kim','Đầm dạ hội vàng tay dài',0,190000,1990000,'VELORA Atelier','Champagne',[0,1,2],'velora-look-14.jpg','Vải ánh kim'],
 ['Thiên Lam','Set áo và chân váy xanh nhạt',3,150000,1550000,'VELORA Atelier','Xanh',[2,3,4],'velora-look-15.jpg','Vải may đo'],
]
export const products = entries.map(([name,subtitle,category,rent,sale,brand,color,events,image,material],i)=>({
 id:i+1,name,subtitle,category:categories[category],rent,sale,original:rent*2,deposit:rent*2,
 brand,color,occasions:events.map(e=>occasions[e]),image,material,
 outlet:i%4===1, popularity:100-i,
 sizes:i===3?['M','L','XL']:i===4?['S','M','L','XL']:i%3===1?['XS','S','M']:['XS','S','M','L'],
}))
export const brands = [...new Set(products.map(product => product.brand))]
export const money = value => new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND'}).format(value)
export function recoverImage(event) {
 const image = event.currentTarget
 if (image.dataset.fallbackApplied) {
  image.style.opacity = '0'
  return
 }
 image.dataset.fallbackApplied = 'true'
 image.src = photo(0)
}
export function today() {
 const now = new Date()
 return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
}
export function returnDate(start,days) {
 const date = new Date(start+'T12:00:00')
 date.setDate(date.getDate()+days)
 return date.toLocaleDateString('vi-VN')
}
export const outletPrice = product => product.outlet ? Math.round(product.sale * .3) : product.sale
export const itemPrice = item => item.mode==='rent' ? item.product.rent*item.days+(item.backupFee ?? 0) : item.price ?? item.product.sale
export function totals(items,coupon) {
 let subtotal=0, rental=0, deposit=0
 for(const item of items){
  const charge=itemPrice(item)*item.qty
  subtotal+=charge
  if(item.mode==='rent'){rental+=charge;deposit+=item.product.deposit*item.qty}
 }
 const discount = Math.round((coupon==='KOL50'?rental:coupon?subtotal:0)/2)
 return {subtotal,deposit,discount,total:subtotal+deposit-discount}
}
