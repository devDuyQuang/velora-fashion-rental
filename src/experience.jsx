import React,{useEffect,useRef,useState} from 'react'
import {CalendarDays,ChevronDown,ChevronLeft,ChevronRight,Heart,Percent,Shirt,Sparkles,Star} from 'lucide-react'
import {brands,money,photo,products,recoverImage} from './data.js'

export const catalogLink = (path,filters) => '#'+path+'?'+new URLSearchParams(filters)
const clothing = [
 ['Evening Gowns & Events','Evening Gowns'],['Party Dresses','Party Dresses'],
 ['Traditional & Modern Ao Dai','Ao Dai'],['Women’s Suits','Suits'],['Resortwear & Travel','Resortwear'],
]
const occasions = ['Wedding & Engagement','Birthday & Party','Graduation & Yearbook','Date & Café','Travel & Vacation','Photoshoot & Special Events','Tet & Traditional Occasions','Work & Formal Events']
const menus = [
 ['Rent','/rent',[
  ['Shop by Category',clothing.map(([name,category])=>[name,catalogLink('/rent',{category})])],
  ['Shop by Occasion',occasions.map(occasion=>[occasion,catalogLink('/rent',{occasion})])],
 ]],
 ['Accessories','/collection?category=Accessories',[
  ['Accessories',['Handbags','Jewelry','Shoes'].map(category=>[category,catalogLink('/rent',{category})])],
 ]],
 ['Brands','/brands',[['Local Brands & Designers',brands.map(brand=>[brand,catalogLink('/collection',{brand})])]]],
 ['Membership','/membership'],
 ['Guides & Policies','/policy',[['Service Guide', [['How to Rent','#/policy/process'],['TrueSteam Sanitization','#/policy/steam'],['FAQ','#/policy/faq']]]]],
]
export function Navigation({path,mobile}) {
 const [open,setOpen]=useState('')
 const navRef=useRef(null)
 const canHover=()=>!mobile&&window.matchMedia('(hover: hover) and (pointer: fine)').matches
 useEffect(()=>setOpen(''),[path,mobile])
 useEffect(()=>{
  const close=e=>{if(e.key==='Escape'||(e.type==='pointerdown'&&!navRef.current?.contains(e.target)))setOpen('')}
  document.addEventListener('keydown',close)
  document.addEventListener('pointerdown',close)
  return ()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close)}
 },[])
 return <nav ref={navRef} className={mobile?'open':''} aria-label="Main navigation">
  <a className={path==='/'?'active':''} href="#/">Home</a>
  {menus.map(([name,url,groups])=><div key={url} className={'nav-entry'+(url==='/brands'?' brands-entry':'')} onMouseEnter={()=>{if(groups&&canHover())setOpen(url)}} onMouseLeave={()=>{if(groups&&canHover())setOpen('')}}>
   <a className={path.split('?')[0]===url?'active':''} href={'#'+url} onClick={()=>setOpen('')}>{name}</a>
   {groups&&<><button className="menu-toggle" type="button" aria-label={'Browse '+name} aria-expanded={open===url} onClick={()=>setOpen(open===url?'':url)}><ChevronDown size={15}/></button>
    <div className={'mega-menu'+(url==='/brands'?' brands-menu':'')+(open===url?' is-open':'')} aria-hidden={open!==url} inert={open!==url}>{groups.map(([title,links])=><div key={title}><h3>{title}</h3><div className={url==='/brands'?'brands-menu-grid':undefined}>{links.map(([label,href])=><a href={href} onClick={()=>setOpen('')} key={href}>{label}</a>)}</div></div>)}</div></>}
  </div>)}
 </nav>
}

const slides = [
 {image:7,label:'THE DESIGNER CLOSET',title:'Designer style,',accent:'without limits.',body:'Save up to 80% on designer looks for every occasion.'},
 {image:13,label:'FLEXIBLE RENTALS',title:'Memorable moments,',accent:'your signature style.',body:'Discover curated looks for weddings, parties and graduation.'},
 {image:14,label:'VELORA MEMBERSHIP',title:'A new month,',accent:'endless inspiration.',body:'Find a monthly rental plan to suit your schedule.'},
]
export function Hero() {
 const [active,setActive]=useState(0)
 const [paused,setPaused]=useState(false)
 const slide=slides[active]
 const move=direction=>setActive(current=>(current+direction+slides.length)%slides.length)
 useEffect(()=>{
  if(paused) return undefined
  const timer=setTimeout(()=>setActive(current=>(current+1)%slides.length),2000)
  return ()=>clearTimeout(timer)
 },[active,paused])
 return <section className="hero pitch-hero" aria-label="Velora collection" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setPaused(false)}}>
  <div className="hero-slides" aria-hidden="true">{slides.map((item,index)=><div className={'hero-slide '+(index===active?'active':'')} key={item.image} style={{backgroundImage:`url('${photo(item.image)}')`}}/>)}</div>
  <div className="container hero-copy hero-copy-enter" key={slide.image}><p className="eyebrow"><span/>{slide.label}</p><h1>{slide.title}<br/><em>{slide.accent}</em></h1><p>{slide.body}</p><div className="actions"><a className="button champagne" href="#/rent">Rent Now</a><a className="button outline-light" href="#/membership">Explore Membership</a></div></div>
  <div className="slider-controls"><button aria-label="Previous slide" onClick={()=>move(-1)}><ChevronLeft size={20}/></button>{slides.map((s,i)=><button key={s.image} className="slide-dot" aria-label={'Banner '+(i+1)} aria-pressed={active===i} onClick={()=>setActive(i)}/>)}<button aria-label="Next slide" onClick={()=>move(1)}><ChevronRight size={20}/></button></div>
 </section>
}

const highlights = [
 [Shirt,'5,000+ Designs','Explore styles from premium brands.'],
 [Percent,'Exclusive Offers','Enjoy 50% off your first rental with KOL50.'],
 [Sparkles,'TrueSteam Sanitization','Spa-quality care to refresh and preserve every piece.'],
 [CalendarDays,'Flexible Rental Dates','Rent for today or book ahead with ease.'],
]
const visualCategories = [
 ['Evening Gowns',0,{category:'Evening Gowns'}],['Ao Dai',4,{category:'Ao Dai'}],
 ['Wedding Guest',8,{occasion:'Wedding & Engagement'}],['Tailored Suits',3,{category:'Suits'}],['Designer Bags',10,{category:'Handbags'}],
]
const tabs = ['Most Rented','New Arrivals']
export function PitchHome({Grid,quick,favorites,toggleFavorite}) {
 const [tab,setTab]=useState(0)
 const featured = [...products].sort((a,b)=>tab===0?b.popularity-a.popularity:b.id-a.id)
 return <>
  <Hero/>
  <section className="services"><div className="container service-grid">{highlights.map(([Icon,title,desc])=><article key={title}><div className="service-icon"><Icon size={23}/></div><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div></section>
  <section className="container section category-section"><div className="section-title"><p className="eyebrow">CURATED FOR YOU</p><h2>Featured Categories</h2></div><div className="visual-grid">{visualCategories.map(([title,image,query])=><a key={title} href={catalogLink('/rent',query)}><img src={photo(image)} alt="" loading="lazy" onError={recoverImage}/><span>{title}</span></a>)}</div></section>
  <section className="container featured"><div className="section-title"><p className="eyebrow">THE VELORA CLOSET</p><h2>Featured Designs</h2></div>
   <div className="tabs">{tabs.map((label,i)=><button key={label} className={tab===i?'selected':''} aria-pressed={tab===i} onClick={()=>setTab(i)}>{label}</button>)}</div>
   <Grid items={featured.slice(0,4)} mode="rent" quick={quick} favorites={favorites} toggleFavorite={toggleFavorite}/>
   <div className="center"><a className="button secondary" href="#/collection">View All Designs</a></div>
  </section>
  <section className="lookbook"><div className="container section"><div className="section-title"><p className="eyebrow">COMMUNITY LOOKBOOK</p><h2>KOL & Community</h2><p className="muted">Favorite looks for unforgettable occasions.</p></div><div className="look-grid">{[[0,'An Evening Affair'],[8,'A Wedding Celebration'],[9,'Weekend Getaway']].map(([image,name],i)=><article key={name}><img src={photo(image)} alt={name} loading="lazy" onError={recoverImage}/><div><h3>{name}</h3><a className="button secondary" href={'#/product/'+[1,7,8][i]+'/rent'}>Rent This Look</a></div></article>)}</div></div></section>
 </>
}

export function FavoriteButton({product,favorites,toggleFavorite}) {
 const picked=favorites.includes(product.id)
 return <button className="favorite icon-button" type="button" aria-label={(picked?'Remove from wishlist: ':'Add to wishlist: ')+product.name} aria-pressed={picked} onClick={()=>toggleFavorite(product.id)}><Heart size={19} fill={picked?'currentColor':'none'}/></button>
}

export function Brands() {
 return <><div className="page-banner"><p className="eyebrow">DESIGNERS & LOCAL BRANDS</p><h1>Brands</h1></div><section className="container section"><div className="brand-grid">{brands.map(brand=><a className="brand-tile" key={brand} href={catalogLink('/collection',{brand})}><h2>{brand}</h2><span>{products.filter(p=>p.brand===brand).length} designs</span></a>)}</div></section></>
}

const planGroups = [
 ['Monthly Membership', [
  ['Basic Member','399,000 VND/mo',['2 outfits (Basic/Standard, 3 days/turn) + 1 accessory','10% off extra rentals','Free TrueSteam cleaning & 50% off deposit (25% retail).']],
  ['Pro Member','699,000 VND/mo',['3 outfits (All lines incl. Premium, 3 days/turn) + 3 accessories','15% off extra rentals & 1-on-1 stylist advice','Free TrueSteam, 50% off deposit (24h refund) & 7-day early booking.']],
 ]],
 ['B2B Packages (Studios, MUAs & Clubs)', [
  ['Tier 1: Studio Concept','1,200,000 VND',['5 outfits + 5 accessories (~240K/set — Save 17%)','2–3 days (Mon–Thu priority) + AI group color palette','Free TrueSteam, 1 backup size & 25% reduced deposit.']],
  ['Tier 2: Event & Student Club','1,800,000 VND',['8 outfits + 8 accessories (~225K/set — Save 22%)','3 days + pre-event fitting & sponsor logo placement','Free TrueSteam, dust bags & 0 VND cash deposit (with Uni letter).']],
 ]],
]
export function Membership({selected,select}) {
 return <><div className="page-banner"><p className="eyebrow">VELORA MEMBERSHIP</p><h1>Membership</h1><p>Designer fashion, on your terms.</p></div><section className="container section">{planGroups.map(([group,plans])=><section key={group}><h2>{group}</h2><div className="plan-grid">{plans.map(([name,price,benefits])=><article className={name==='Pro Member'?'plan vip':'plan'} key={name}><h2>{name}</h2><p className="plan-price">{price}</p>{benefits.map(benefit=><p key={benefit}>{benefit}</p>)}<button className={'button '+(name==='Pro Member'?'champagne':'primary')} aria-pressed={selected===name} onClick={()=>select(name)}>{selected===name?'Selected: '+name:'Choose '+name}</button></article>)}</div></section>)}</section></>
}
