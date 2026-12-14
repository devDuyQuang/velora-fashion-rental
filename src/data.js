export const categories = ['Evening Gowns', 'Party Dresses', 'Ao Dai', 'Suits', 'Workwear', 'Resortwear', 'Accessories', 'Handbags', 'Jewelry', 'Shoes']
export const occasions = ["Wedding & Engagement", "Birthday & Party", "Graduation & Yearbook", "Date & Café", "Travel & Vacation", "Photoshoot & Special Events", "Tet & Traditional Occasions", "Work & Formal Events"]
export const styles = ["Elegant", "Princess", "Edgy", "Vintage–Bohemian", "Active & Casual", "Traditional"]
export const occasionStyles = {
 'Wedding & Engagement': [['Elegant','refined and sophisticated'],['Princess','feminine and graceful']],
 'Birthday & Party': [['Edgy','bold and striking'],['Princess','feminine and glamorous'],['Elegant','refined']],
 'Graduation & Yearbook': [['Elegant',''],['Princess','']],
 'Date & Café': [['Princess','soft and feminine'],['Vintage–Bohemian','romantic and vintage-inspired'],['Active & Casual','youthful and energetic']],
 'Travel & Vacation': [['Vintage–Bohemian','free-spirited and bohemian'],['Active & Casual','relaxed and active'],['Princess','feminine']],
 'Photoshoot & Special Events': [['Vintage–Bohemian','vintage and artistic'],['Princess','romantic and dreamy'],['Edgy','bold and fashion-forward']],
 'Tet & Traditional Occasions': [['Traditional','traditional'],['Elegant','refined and graceful']],
 'Work & Formal Events': [['Elegant','polished and refined'],['Active & Casual','minimal and modern']],
}
export const occasionAliases = {'Wedding & Engagement':'Wedding & Engagement','Graduation & Yearbook':'Graduation & Yearbook','Travel & Vacation':'Travel & Vacation','Photoshoot & Special Events':'Photoshoot & Special Events','Work & Formal Events':'Work & Formal Events'}
export const sizes = ['XS', 'S', 'M', 'L', 'XL']
// Ảnh số được dùng bởi các khu vực có sẵn trên trang chủ.
const legacyPhotos = ['image85.jpg', 'image50.jpg', 'image22.jpg', 'image24.jpg', 'image76.jpg', 'image5.jpg', 'image16.jpg', 'image93.jpg', 'image69.jpg', 'image28.jpg', 'image48.png', 'image54.jpg', 'image72.jpg', 'image97.jpg', 'image86.jpg']
export const photo = index => `/images/${typeof index === 'string' ? index : legacyPhotos[index] || legacyPhotos[0]}`
const entries = [
  {
    "name": "Pale Yellow Party Dress",
    "subtitle": "Pale Yellow Party Dress",
    "category": "Evening Gowns",
    "rent": 120000.0,
    "sale": 1200000,
    "brand": "Angeletta",
    "color": "Yellow",
    "occasions": [
      "Wedding & Engagement",
      "Wedding & Engagement"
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
    "name": "White Party Dress",
    "subtitle": "White Party Dress",
    "category": "Evening Gowns",
    "rent": 110000.0,
    "sale": 1300000,
    "brand": "Marble Rose",
    "color": "White",
    "occasions": [
      "Wedding & Engagement",
      "Wedding & Engagement"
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
    "name": "Pink Party Dress",
    "subtitle": "Pink Party Dress",
    "category": "Party Dresses",
    "rent": 116666.66666666667,
    "sale": 1400000,
    "brand": "De Nio",
    "color": "Pink",
    "occasions": [
      "Wedding & Engagement",
      "Wedding & Engagement"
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
    "name": "White Occasion Outfit",
    "subtitle": "White Occasion Outfit",
    "category": "Party Dresses",
    "rent": 110000.0,
    "sale": 1350000,
    "brand": "Trio Ji",
    "color": "White",
    "occasions": [
      "Wedding & Engagement",
      "Wedding & Engagement"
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
    "name": "Floral Party Dress",
    "subtitle": "Floral Party Dress",
    "category": "Party Dresses",
    "rent": 106666.66666666667,
    "sale": 1200000,
    "brand": "runrunsweet",
    "color": "Black",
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
    "name": "White Tiered Dress",
    "subtitle": "White Tiered Dress",
    "category": "Party Dresses",
    "rent": 106666.66666666667,
    "sale": 1280000,
    "brand": "Delicate",
    "color": "White",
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
    "name": "Pink Tiered Gown",
    "subtitle": "Pink Tiered Gown",
    "category": "Evening Gowns",
    "rent": 113333.33333333333,
    "sale": 1380000,
    "brand": "Glamdoll",
    "color": "Pink",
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
    "name": "White Graduation Dress",
    "subtitle": "White Graduation Dress",
    "category": "Party Dresses",
    "rent": 73333.33333333333,
    "sale": 880000,
    "brand": "OnOn MADE / ONONMM",
    "color": "White",
    "occasions": [
      "Graduation & Yearbook",
      "Graduation & Yearbook"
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
    "name": "White Long Dress",
    "subtitle": "White Long Dress",
    "category": "Party Dresses",
    "rent": 66666.66666666667,
    "sale": 780000,
    "brand": "OnOn MADE / ONONMM",
    "color": "White",
    "occasions": [
      "Graduation & Yearbook",
      "Graduation & Yearbook"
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
    "name": "Blue Long Dress",
    "subtitle": "Blue Long Dress",
    "category": "Party Dresses",
    "rent": 66666.66666666667,
    "sale": 780000,
    "brand": "VENUIE",
    "color": "Blue",
    "occasions": [
      "Graduation & Yearbook",
      "Graduation & Yearbook"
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
    "name": "Short Date Dress",
    "subtitle": "Short Date Dress",
    "category": "Party Dresses",
    "rent": 50000.0,
    "sale": 695000,
    "brand": "Brand Unspecified",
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
    "name": "Top and Jeans Set",
    "subtitle": "Top and Jeans Set",
    "category": "Workwear",
    "rent": 46666.666666666664,
    "sale": 550000,
    "brand": "The MAVEN",
    "color": "White",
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
    "name": "Blue Top and Jeans Set",
    "subtitle": "Blue Top and Jeans Set",
    "category": "Workwear",
    "rent": 516666.6666666667,
    "sale": 600000,
    "brand": "L Seoul / LSOUL",
    "color": "Blue",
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
    "name": "Brown Skirt Set",
    "subtitle": "Brown Skirt Set",
    "category": "Workwear",
    "rent": 41666.666666666664,
    "sale": 549000,
    "brand": "DEZUS",
    "color": "Brown",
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
    "name": "Blue Vacation Set",
    "subtitle": "Blue Vacation Set",
    "category": "Resortwear",
    "rent": 50000.0,
    "sale": 580000,
    "brand": "iebikinis",
    "color": "Blue",
    "occasions": [
      "Travel & Vacation",
      "Travel & Vacation"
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
    "name": "Pink Floral Vacation Dress",
    "subtitle": "Pink Floral Vacation Dress",
    "category": "Resortwear",
    "rent": 63000.0,
    "sale": 1150000,
    "brand": "IAMCOCO",
    "color": "Pink",
    "occasions": [
      "Travel & Vacation",
      "Travel & Vacation"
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
    "name": "Blue Photoshoot Dress",
    "subtitle": "Blue Photoshoot Dress",
    "category": "Resortwear",
    "rent": 113333.33333333333,
    "sale": 1440000,
    "brand": "em.MAD",
    "color": "Blue",
    "occasions": [
      "Travel & Vacation",
      "Travel & Vacation"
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
    "name": "White Vacation Dress",
    "subtitle": "White Vacation Dress",
    "category": "Resortwear",
    "rent": 110000.0,
    "sale": 1340000,
    "brand": "JENNIE CHOO",
    "color": "White",
    "occasions": [
      "Travel & Vacation",
      "Travel & Vacation"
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
    "name": "White Photoshoot Dress",
    "subtitle": "White Photoshoot Dress",
    "category": "Evening Gowns",
    "rent": 120000.0,
    "sale": 1450000,
    "brand": "Oceana London",
    "color": "White",
    "occasions": [
      "Photoshoot & Special Events",
      "Photoshoot & Special Events"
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
    "name": "Red Event Gown",
    "subtitle": "Red Event Gown",
    "category": "Evening Gowns",
    "rent": 123333.33333333333,
    "sale": 1600000,
    "brand": "CHATS / C.DAM",
    "color": "Red",
    "occasions": [
      "Photoshoot & Special Events",
      "Photoshoot & Special Events"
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
    "name": "Pink Photoshoot Dress",
    "subtitle": "Pink Photoshoot Dress",
    "category": "Evening Gowns",
    "rent": 130000.0,
    "sale": 1500000,
    "brand": "JENNIE CHOO",
    "color": "Pink",
    "occasions": [
      "Photoshoot & Special Events",
      "Photoshoot & Special Events"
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
    "name": "Black Traditional Outfit",
    "subtitle": "Black Traditional Outfit",
    "category": "Ao Dai",
    "rent": 79666.66666666667,
    "sale": 880000,
    "brand": "ĐING ĐANG",
    "color": "Black",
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
    "name": "Blue Patterned Ao Dai",
    "subtitle": "Blue Patterned Ao Dai",
    "category": "Ao Dai",
    "rent": 81333.33333333333,
    "sale": 850000,
    "brand": "ĐING ĐANG",
    "color": "Blue",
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
    "name": "Patterned Ao Dai",
    "subtitle": "Patterned Ao Dai",
    "category": "Ao Dai",
    "rent": 63333.333333333336,
    "sale": 780000,
    "brand": "Ritara Closet",
    "color": "Blue",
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
    "name": "Pink Patterned Ao Dai",
    "subtitle": "Pink Patterned Ao Dai",
    "category": "Ao Dai",
    "rent": 79333.33333333333,
    "sale": 760000,
    "brand": "LINN Design",
    "color": "Pink",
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
    "name": "Elegant Blue Set",
    "subtitle": "Elegant Blue Set",
    "category": "Suits",
    "rent": 109666.66666666667,
    "sale": 1400000,
    "brand": "KEIRA TONG",
    "color": "Blue",
    "occasions": [
      "Work & Formal Events",
      "Work & Formal Events"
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
    "name": "Elegant Pink Blouse",
    "subtitle": "Elegant Pink Blouse",
    "category": "Workwear",
    "rent": 93333.33333333333,
    "sale": 890000,
    "brand": "HEBE Design",
    "color": "Pink",
    "occasions": [
      "Work & Formal Events",
      "Work & Formal Events"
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
    "name": "White Womens Suit",
    "subtitle": "White Womens Suit",
    "category": "Suits",
    "rent": 133333.33333333334,
    "sale": 1600000,
    "brand": "HEBE Design",
    "color": "White",
    "occasions": [
      "Work & Formal Events",
      "Work & Formal Events"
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
    "name": "Elegant White Set",
    "subtitle": "Elegant White Set",
    "category": "Suits",
    "rent": 126666.66666666667,
    "sale": 1500000,
    "brand": "CHATS / C.DAM",
    "color": "White",
    "occasions": [
      "Work & Formal Events",
      "Work & Formal Events"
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
 ['JAMOS Handbag','JAMOS',400000,40000,'Handbags',['image84.png']],
 ['HANA Earrings','HANA',175000,20000,'Jewelry',['image51.png']],
 ['CVON Earrings','CVON',165000,15000,'Jewelry',['image12.png','image92.png']],
 ['HANA Necklace','HANA',157000,15000,'Jewelry',['image91.png']],
 ['HANA Delicate Necklace','HANA',125000,12000,'Jewelry',['image102.png','image66.png']],
 ['HANA Bracelet','HANA',300000,30000,'Jewelry',['image27.png','image95.png']],
 ['HANA Crystal Bracelet','HANA',400000,35000,'Jewelry',['image56.png','image57.png']],
 ['HANA Brooch','HANA',500000,40000,'Jewelry',['image23.png']],
 ['MINAS Ring','MINAS',350000,30000,'Jewelry',['image68.png','image75.png']],
 ['KUINA Ring','KUINA',165000,16000,'Jewelry',['image13.png','image106.png']],
 ['GUOU Watch','GUOU',500000,50000,'Jewelry',['image8.png','image3.png']],
 ['VERCHINI Handbag','VERCHINI',500000,50000,'Handbags',['image49.png']],
 ['LYN Handbag','LYN',550000,55000,'Handbags',['image48.png','image45.png','image60.png']],
 ['Pink VERCHINI Handbag','VERCHINI',350000,40000,'Handbags',['image100.png','image96.png']],
 ['LECAS Handbag','LECAS',550000,50000,'Handbags',['image7.png','image9.png']],
 ['JUNO Handbag','JUNO',450000,45000,'Handbags',['image109.png','image6.png']],
].map(([name, brand, sale, rent3, category, images]) => ({
 name, subtitle:name, brand, sale, rent:rent3 === null ? null : rent3/3,
 category, group:'Accessories', color:'', occasions:[], styles:[], image:images[0], images,
}))
// Fabric and material details are illustrative for the prototype.
const sampleMaterials = ["Satin", "Crepe", "Chiffon", "Crepe", "Floral chiffon", "Embroidered tulle", "Organza", "Lace", "Satin", "Satin", "Textured jacquard", "Cotton blend and denim", "Knit and denim", "Stretch jersey", "Stretch jersey", "Floral chiffon", "Tulle", "Cotton voile", "Organza", "Crepe", "Lace", "Silk-blend brocade", "Embroidered organza", "Printed brocade", "Printed silk blend", "Suiting fabric", "Chiffon", "Suiting fabric", "Crepe", "Faux leather", "Alloy and crystal", "Alloy and faux pearl", "Alloy and crystal", "Alloy", "Gold-tone alloy", "Alloy and crystal", "Alloy and enamel", "Alloy and crystal", "Metal alloy", "Stainless steel", "Faux leather", "Faux leather", "Faux leather", "Faux leather", "Faux leather"]
const descriptionByCategory = {
 'Evening Gowns':'Designed for celebrations and evening events, this statement silhouette pairs beautifully with understated accessories.',
 'Party Dresses':'A polished choice for parties and special occasions, with an expressive silhouette suited to a dressed-up look.',
 'Ao Dai':'A contemporary take on traditional Vietnamese occasion dressing, ideal for celebrations and portrait sessions.',
 'Suits':'A tailored look for formal events, styled shoots and elevated daytime occasions.',
 'Workwear':'An easy-to-style look for contemporary occasions, from casual meetings to creative shoots.',
 'Resortwear':'A relaxed, photo-ready look for holidays, travel and sunlit occasions.',
 'Handbags':'A versatile finishing touch for events, dinners and styled looks.',
 'Jewelry':'An elegant accent to complete a curated occasion outfit.',
}
export const products = [...entries, ...accessories].map((product, i) => ({
 ...product, id:i+1, rent:product.rent > 0 ? product.rent : Math.round(product.sale * .25 / 10000) * 10000 / 3, deposit:product.sale * .5,
 material:sampleMaterials[i], description:`${product.name} features a ${sampleMaterials[i].toLowerCase()} look. ${descriptionByCategory[product.category] || 'A refined addition to your occasion wardrobe.'}`, outlet:product.group !== 'Accessories' && i%4===1, popularity:100-i,
 sizes:product.group === 'Accessories' ? ['Freesize'] : ['XS','S','M','L'],
}))
export const brands = [...new Set(products.map(product => product.brand))]
export const money = value => `${new Intl.NumberFormat('en-US', {maximumFractionDigits: 0}).format(value)} VND`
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
export const itemPrice = item => item.mode==='rent' ? item.product.rent*item.days : item.price ?? item.product.sale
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
