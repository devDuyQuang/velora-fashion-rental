export const categories = ['Váy dạ hội', 'Đầm dự tiệc', 'Áo dài', 'Vest/Suit', 'Váy công sở', 'Đồ đi biển', 'Accessories', 'Túi xách', 'Trang sức', 'Giày']
export const occasions = ["Wedding & Engagement", "Birthday & Party", "Graduation & Yearbook", "Date & Café", "Travel & Vacation", "Photoshoot & Special Events", "Tet & Traditional Occasions", "Work & Formal Events", "Tiệc cưới", "Prom/Kỷ yếu", "Chụp ảnh Lookbook", "Công sở cao cấp", "Du lịch"]
export const styles = ["Elegant", "Princess", "Edgy", "Vintage–Bohemian", "Active & Casual", "Traditional"]
export const occasionStyles = {
 'Wedding & Engagement': [['Elegant','Thanh lịch, sang trọng'],['Princess','Nữ tính, tiểu thư']],
 'Birthday & Party': [['Edgy','Cá tính, nổi bật'],['Princess','Nữ tính, lộng lẫy'],['Elegant','Thanh lịch']],
 'Graduation & Yearbook': [['Elegant',''],['Princess','']],
 'Date & Café': [['Princess','Nữ tính, nhẹ nhàng'],['Vintage–Bohemian','Cổ điển, thơ mộng'],['Active & Casual','Năng động, trẻ trung']],
 'Travel & Vacation': [['Vintage–Bohemian','Phóng khoáng, boho'],['Active & Casual','Năng động, thoải mái'],['Princess','Nữ tính']],
 'Photoshoot & Special Events': [['Vintage–Bohemian','Cổ điển, nghệ thuật'],['Princess','Nàng thơ, tiểu thư'],['Edgy','Cá tính, thời trang']],
 'Tet & Traditional Occasions': [['Traditional','Truyền thống'],['Elegant','Thanh lịch, trang nhã']],
 'Work & Formal Events': [['Elegant','Thanh lịch, chỉn chu'],['Active & Casual','Tối giản, hiện đại']],
}
export const occasionAliases = {'Tiệc cưới':'Wedding & Engagement','Prom/Kỷ yếu':'Graduation & Yearbook','Du lịch':'Travel & Vacation','Chụp ảnh Lookbook':'Photoshoot & Special Events','Công sở cao cấp':'Work & Formal Events'}
export const sizes = ['XS', 'S', 'M', 'L', 'XL']
// Ảnh số được dùng bởi các khu vực có sẵn trên trang chủ.
const legacyPhotos = ['image85.jpg', 'image50.jpg', 'image22.jpg', 'image24.jpg', 'image76.jpg', 'image5.jpg', 'image16.jpg', 'image93.jpg', 'image69.jpg', 'image28.jpg', 'image48.png', 'image54.jpg', 'image72.jpg', 'image97.jpg', 'image86.jpg']
export const photo = index => `/images/${typeof index === 'string' ? index : legacyPhotos[index] || legacyPhotos[0]}`
const entries = [
  {
    "name": "Đầm vàng nhạt dự tiệc",
    "subtitle": "Đầm vàng nhạt dự tiệc",
    "category": "Váy dạ hội",
    "rent": 120000.0,
    "sale": 1200000,
    "brand": "Angeletta",
    "color": "Vàng",
    "occasions": [
      "Wedding & Engagement",
      "Tiệc cưới"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image85.jpg",
    "images": [
      "image85.jpg",
      "image39.jpg",
      "image78.jpg",
      "image25.jpg"
    ]
  },
  {
    "name": "Đầm trắng dự tiệc",
    "subtitle": "Đầm trắng dự tiệc",
    "category": "Váy dạ hội",
    "rent": 110000.0,
    "sale": 1300000,
    "brand": "Marble Rose",
    "color": "Trắng",
    "occasions": [
      "Wedding & Engagement",
      "Tiệc cưới"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image15.jpg",
    "images": [
      "image15.jpg",
      "image53.png",
      "image105.jpg"
    ]
  },
  {
    "name": "Đầm hồng dự tiệc",
    "subtitle": "Đầm hồng dự tiệc",
    "category": "Đầm dự tiệc",
    "rent": 116666.66666666667,
    "sale": 1400000,
    "brand": "De Nio",
    "color": "Hồng",
    "occasions": [
      "Wedding & Engagement",
      "Tiệc cưới"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image50.jpg",
    "images": [
      "image50.jpg",
      "image1.jpg",
      "image40.jpg",
      "image18.jpg"
    ]
  },
  {
    "name": "Thiết kế trắng dự tiệc",
    "subtitle": "Thiết kế trắng dự tiệc",
    "category": "Đầm dự tiệc",
    "rent": 110000.0,
    "sale": 1350000,
    "brand": "Trio Ji",
    "color": "Trắng",
    "occasions": [
      "Wedding & Engagement",
      "Tiệc cưới"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image22.jpg",
    "images": [
      "image22.jpg",
      "image11.jpg",
      "image63.jpg"
    ]
  },
  {
    "name": "Đầm hoa dự tiệc",
    "subtitle": "Đầm hoa dự tiệc",
    "category": "Đầm dự tiệc",
    "rent": 106666.66666666667,
    "sale": 1200000,
    "brand": "runrunsweet",
    "color": "Đen",
    "occasions": [
      "Birthday & Party"
    ],
    "styles": [
      "Edgy",
      "Princess",
      "Elegant"
    ],
    "image": "image67.jpg",
    "images": [
      "image67.jpg",
      "image14.jpg",
      "image44.jpg"
    ]
  },
  {
    "name": "Đầm trắng xếp tầng",
    "subtitle": "Đầm trắng xếp tầng",
    "category": "Đầm dự tiệc",
    "rent": 106666.66666666667,
    "sale": 1280000,
    "brand": "Delicate",
    "color": "Trắng",
    "occasions": [
      "Birthday & Party"
    ],
    "styles": [
      "Edgy",
      "Princess",
      "Elegant"
    ],
    "image": "image5.jpg",
    "images": [
      "image5.jpg",
      "image107.jpg",
      "image101.jpg"
    ]
  },
  {
    "name": "Đầm hồng xếp tầng",
    "subtitle": "Đầm hồng xếp tầng",
    "category": "Váy dạ hội",
    "rent": 113333.33333333333,
    "sale": 1380000,
    "brand": "Glamdoll",
    "color": "Hồng",
    "occasions": [
      "Birthday & Party"
    ],
    "styles": [
      "Edgy",
      "Princess",
      "Elegant"
    ],
    "image": "image16.jpg",
    "images": [
      "image16.jpg",
      "image33.jpg",
      "image10.jpg"
    ]
  },
  {
    "name": "Đầm trắng kỷ yếu",
    "subtitle": "Đầm trắng kỷ yếu",
    "category": "Đầm dự tiệc",
    "rent": 73333.33333333333,
    "sale": 880000,
    "brand": "OnOn MADE / ONONMM",
    "color": "Trắng",
    "occasions": [
      "Graduation & Yearbook",
      "Prom/Kỷ yếu"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image83.jpg",
    "images": [
      "image83.jpg",
      "image70.jpg",
      "image30.jpg"
    ]
  },
  {
    "name": "Đầm trắng dáng dài",
    "subtitle": "Đầm trắng dáng dài",
    "category": "Đầm dự tiệc",
    "rent": 66666.66666666667,
    "sale": 780000,
    "brand": "OnOn MADE / ONONMM",
    "color": "Trắng",
    "occasions": [
      "Graduation & Yearbook",
      "Prom/Kỷ yếu"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image54.jpg",
    "images": [
      "image54.jpg",
      "image114.jpg",
      "image90.jpg"
    ]
  },
  {
    "name": "Đầm xanh dáng dài",
    "subtitle": "Đầm xanh dáng dài",
    "category": "Đầm dự tiệc",
    "rent": 66666.66666666667,
    "sale": 780000,
    "brand": "VENUIE",
    "color": "Xanh",
    "occasions": [
      "Graduation & Yearbook",
      "Prom/Kỷ yếu"
    ],
    "styles": [
      "Elegant",
      "Princess"
    ],
    "image": "image72.jpg",
    "images": [
      "image72.jpg",
      "image103.jpg",
      "image41.jpg"
    ]
  },
  {
    "name": "Đầm ngắn hẹn hò",
    "subtitle": "Đầm ngắn hẹn hò",
    "category": "Đầm dự tiệc",
    "rent": 50000.0,
    "sale": 695000,
    "brand": "Chưa rõ thương hiệu",
    "color": "Be",
    "occasions": [
      "Date & Café"
    ],
    "styles": [
      "Princess",
      "Vintage–Bohemian",
      "Active & Casual"
    ],
    "image": "image61.jpg",
    "images": [
      "image61.jpg",
      "image36.jpg",
      "image87.png"
    ]
  },
  {
    "name": "Set áo và quần jeans",
    "subtitle": "Set áo và quần jeans",
    "category": "Váy công sở",
    "rent": 46666.666666666664,
    "sale": 550000,
    "brand": "The MAVEN",
    "color": "Trắng",
    "occasions": [
      "Date & Café"
    ],
    "styles": [
      "Princess",
      "Vintage–Bohemian",
      "Active & Casual"
    ],
    "image": "image94.jpg",
    "images": [
      "image94.jpg",
      "image89.jpg",
      "image21.jpg"
    ]
  },
  {
    "name": "Set áo xanh và quần jeans",
    "subtitle": "Set áo xanh và quần jeans",
    "category": "Váy công sở",
    "rent": 516666.6666666667,
    "sale": 600000,
    "brand": "L Seoul / LSOUL",
    "color": "Xanh",
    "occasions": [
      "Date & Café"
    ],
    "styles": [
      "Princess",
      "Vintage–Bohemian",
      "Active & Casual"
    ],
    "image": "image26.jpg",
    "images": [
      "image26.jpg",
      "image108.jpg",
      "image59.jpg"
    ]
  },
  {
    "name": "Set nâu phối chân váy",
    "subtitle": "Set nâu phối chân váy",
    "category": "Váy công sở",
    "rent": 41666.666666666664,
    "sale": 549000,
    "brand": "DEZUS",
    "color": "Nâu",
    "occasions": [
      "Date & Café"
    ],
    "styles": [
      "Princess",
      "Vintage–Bohemian",
      "Active & Casual"
    ],
    "image": "image52.jpg",
    "images": [
      "image52.jpg",
      "image34.jpg",
      "image80.jpg"
    ]
  },
  {
    "name": "Set xanh du lịch",
    "subtitle": "Set xanh du lịch",
    "category": "Đồ đi biển",
    "rent": 50000.0,
    "sale": 580000,
    "brand": "iebikinis",
    "color": "Xanh",
    "occasions": [
      "Travel & Vacation",
      "Du lịch"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Active & Casual",
      "Princess"
    ],
    "image": "image47.jpg",
    "images": [
      "image47.jpg",
      "image110.jpg"
    ]
  },
  {
    "name": "Đầm hoa hồng du lịch",
    "subtitle": "Đầm hoa hồng du lịch",
    "category": "Đồ đi biển",
    "rent": 63000.0,
    "sale": 1150000,
    "brand": "IAMCOCO",
    "color": "Hồng",
    "occasions": [
      "Travel & Vacation",
      "Du lịch"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Active & Casual",
      "Princess"
    ],
    "image": "image28.jpg",
    "images": [
      "image28.jpg",
      "image74.jpg",
      "image19.jpg"
    ]
  },
  {
    "name": "Đầm xanh chụp ảnh",
    "subtitle": "Đầm xanh chụp ảnh",
    "category": "Đồ đi biển",
    "rent": 113333.33333333333,
    "sale": 1440000,
    "brand": "em.MAD",
    "color": "Xanh",
    "occasions": [
      "Travel & Vacation",
      "Du lịch"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Active & Casual",
      "Princess"
    ],
    "image": "image88.jpg",
    "images": [
      "image88.jpg",
      "image31.jpg",
      "image112.jpg"
    ]
  },
  {
    "name": "Đầm trắng du lịch",
    "subtitle": "Đầm trắng du lịch",
    "category": "Đồ đi biển",
    "rent": 110000.0,
    "sale": 1340000,
    "brand": "JENNIE CHOO",
    "color": "Trắng",
    "occasions": [
      "Travel & Vacation",
      "Du lịch"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Active & Casual",
      "Princess"
    ],
    "image": "image69.jpg",
    "images": [
      "image69.jpg",
      "image35.jpg",
      "image32.jpg"
    ]
  },
  {
    "name": "Đầm trắng chụp ảnh",
    "subtitle": "Đầm trắng chụp ảnh",
    "category": "Váy dạ hội",
    "rent": 120000.0,
    "sale": 1450000,
    "brand": "Oceana London",
    "color": "Trắng",
    "occasions": [
      "Photoshoot & Special Events",
      "Chụp ảnh Lookbook"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Princess",
      "Edgy"
    ],
    "image": "image93.jpg",
    "images": [
      "image93.jpg",
      "image62.jpg",
      "image79.jpg"
    ]
  },
  {
    "name": "Đầm đỏ sự kiện",
    "subtitle": "Đầm đỏ sự kiện",
    "category": "Váy dạ hội",
    "rent": 123333.33333333333,
    "sale": 1600000,
    "brand": "CHATS / C.DAM",
    "color": "Đỏ",
    "occasions": [
      "Photoshoot & Special Events",
      "Chụp ảnh Lookbook"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Princess",
      "Edgy"
    ],
    "image": "image86.jpg",
    "images": [
      "image86.jpg",
      "image65.jpg",
      "image111.jpg"
    ]
  },
  {
    "name": "Đầm hồng chụp ảnh",
    "subtitle": "Đầm hồng chụp ảnh",
    "category": "Váy dạ hội",
    "rent": 130000.0,
    "sale": 1500000,
    "brand": "JENNIE CHOO",
    "color": "Hồng",
    "occasions": [
      "Photoshoot & Special Events",
      "Chụp ảnh Lookbook"
    ],
    "styles": [
      "Vintage–Bohemian",
      "Princess",
      "Edgy"
    ],
    "image": "image97.jpg",
    "images": [
      "image97.jpg",
      "image17.jpg",
      "image4.jpg"
    ]
  },
  {
    "name": "Trang phục truyền thống đen",
    "subtitle": "Trang phục truyền thống đen",
    "category": "Áo dài",
    "rent": 79666.66666666667,
    "sale": 880000,
    "brand": "ĐING ĐANG",
    "color": "Đen",
    "occasions": [
      "Tet & Traditional Occasions"
    ],
    "styles": [
      "Traditional",
      "Elegant"
    ],
    "image": "image113.png",
    "images": [
      "image113.png",
      "image64.png"
    ]
  },
  {
    "name": "Áo dài xanh họa tiết",
    "subtitle": "Áo dài xanh họa tiết",
    "category": "Áo dài",
    "rent": 81333.33333333333,
    "sale": 850000,
    "brand": "ĐING ĐANG",
    "color": "Xanh",
    "occasions": [
      "Tet & Traditional Occasions"
    ],
    "styles": [
      "Traditional",
      "Elegant"
    ],
    "image": "image76.jpg",
    "images": [
      "image76.jpg",
      "image77.jpg",
      "image71.png"
    ]
  },
  {
    "name": "Áo dài họa tiết",
    "subtitle": "Áo dài họa tiết",
    "category": "Áo dài",
    "rent": 63333.333333333336,
    "sale": 780000,
    "brand": "Ritara Closet",
    "color": "Xanh",
    "occasions": [
      "Tet & Traditional Occasions"
    ],
    "styles": [
      "Traditional",
      "Elegant"
    ],
    "image": "image104.png",
    "images": [
      "image104.png",
      "image82.png",
      "image42.png"
    ]
  },
  {
    "name": "Áo dài hồng họa tiết",
    "subtitle": "Áo dài hồng họa tiết",
    "category": "Áo dài",
    "rent": 79333.33333333333,
    "sale": 760000,
    "brand": "LINN Design",
    "color": "Hồng",
    "occasions": [
      "Tet & Traditional Occasions"
    ],
    "styles": [
      "Traditional",
      "Elegant"
    ],
    "image": "image73.jpg",
    "images": [
      "image73.jpg",
      "image98.jpg",
      "image99.jpg"
    ]
  },
  {
    "name": "Set xanh thanh lịch",
    "subtitle": "Set xanh thanh lịch",
    "category": "Vest/Suit",
    "rent": 109666.66666666667,
    "sale": 1400000,
    "brand": "KEIRA TONG",
    "color": "Xanh",
    "occasions": [
      "Work & Formal Events",
      "Công sở cao cấp"
    ],
    "styles": [
      "Elegant",
      "Active & Casual"
    ],
    "image": "image24.jpg",
    "images": [
      "image24.jpg",
      "image29.jpg",
      "image43.jpg"
    ]
  },
  {
    "name": "Áo hồng thanh lịch",
    "subtitle": "Áo hồng thanh lịch",
    "category": "Váy công sở",
    "rent": 93333.33333333333,
    "sale": 890000,
    "brand": "HEBE Design",
    "color": "Hồng",
    "occasions": [
      "Work & Formal Events",
      "Công sở cao cấp"
    ],
    "styles": [
      "Elegant",
      "Active & Casual"
    ],
    "image": "image81.png",
    "images": [
      "image81.png"
    ]
  },
  {
    "name": "Bộ vest nữ trắng",
    "subtitle": "Bộ vest nữ trắng",
    "category": "Vest/Suit",
    "rent": 133333.33333333334,
    "sale": 1600000,
    "brand": "HEBE Design",
    "color": "Trắng",
    "occasions": [
      "Work & Formal Events",
      "Công sở cao cấp"
    ],
    "styles": [
      "Elegant",
      "Active & Casual"
    ],
    "image": "image20.jpg",
    "images": [
      "image20.jpg",
      "image46.jpg",
      "image58.jpg"
    ]
  },
  {
    "name": "Set trắng thanh lịch",
    "subtitle": "Set trắng thanh lịch",
    "category": "Vest/Suit",
    "rent": 126666.66666666667,
    "sale": 1500000,
    "brand": "CHATS / C.DAM",
    "color": "Trắng",
    "occasions": [
      "Work & Formal Events",
      "Công sở cao cấp"
    ],
    "styles": [
      "Elegant",
      "Active & Casual"
    ],
    "image": "image2.jpg",
    "images": [
      "image2.jpg",
      "image55.jpg",
      "image38.jpg"
    ]
  }
]
// Giá thuê trong tài liệu được ghi cho từng món; null là giá chưa có trong nguồn.
const accessories = [
 ['Túi xách JAMOS','JAMOS',400000,40000,'Túi xách',['image84.png']],
 ['Bông tai HANA','HANA',175000,20000,'Trang sức',['image51.png']],
 ['Bông tai CVON','CVON',165000,15000,'Trang sức',['image12.png','image92.png']],
 ['Dây chuyền HANA','HANA',157000,15000,'Trang sức',['image91.png']],
 ['Dây chuyền HANA dáng mảnh','HANA',125000,12000,'Trang sức',['image102.png','image66.png']],
 ['Vòng tay HANA','HANA',300000,30000,'Trang sức',['image27.png','image95.png']],
 ['Vòng tay HANA đính đá','HANA',400000,35000,'Trang sức',['image56.png','image57.png']],
 ['Cài áo HANA','HANA',500000,40000,'Trang sức',['image23.png']],
 ['Nhẫn MINAS','MINAS',350000,30000,'Trang sức',['image68.png','image75.png']],
 ['Nhẫn KUINA','KUINA',165000,16000,'Trang sức',['image13.png','image106.png']],
 ['Đồng hồ GUOU','GUOU',500000,50000,'Trang sức',['image8.png','image3.png']],
 ['Túi xách VERCHINI','VERCHINI',500000,50000,'Túi xách',['image49.png']],
 ['Túi xách LYN','LYN',550000,null,'Túi xách',['image48.png','image45.png','image60.png']],
 ['Túi xách VERCHINI màu hồng','VERCHINI',350000,null,'Túi xách',['image100.png','image96.png']],
 ['Túi xách LECAS','LECAS',550000,50000,'Túi xách',['image7.png','image9.png']],
 ['Túi xách JUNO','JUNO',450000,null,'Túi xách',['image109.png','image6.png']],
].map(([name, brand, sale, rent3, category, images]) => ({
 name, subtitle:name, brand, sale, rent:rent3 === null ? null : rent3/3,
 category, group:'Accessories', color:'', occasions:[], styles:[], image:images[0], images,
}))
export const products = [...entries, ...accessories].map((product, i) => ({
 ...product, id:i+1, original:product.group === 'Accessories' || product.rent == null ? null : product.rent*2, deposit:product.rent == null ? null : product.rent*2,
 material:'Chưa cập nhật', outlet:product.group !== 'Accessories' && i%4===1, popularity:100-i,
 sizes:product.group === 'Accessories' ? ['Freesize'] : ['XS','S','M','L'],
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
