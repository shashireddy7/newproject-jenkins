const CATEGORIES = [
  {id:"audio",name:"Audio & sound",icon:"fa-headphones",count:"Sound good"},
  {id:"wearables",name:"Wearables",icon:"fa-stopwatch",count:"Stay connected"},
  {id:"gaming",name:"Tech & gaming",icon:"fa-gamepad",count:"Play your way"},
  {id:"fashion",name:"Style & apparel",icon:"fa-shirt",count:"Wear it well"},
  {id:"home",name:"Home essentials",icon:"fa-house",count:"Live comfortably"},
  {id:"accessories",name:"Accessories",icon:"fa-gem",count:"Finishing touches"}
];
const PRODUCTS = [
  {id:101,title:"Studio Wireless Headphones",category:"audio",label:"AUDIO",price:189,oldPrice:229,rating:"4.9",reviews:324,badge:"BESTSELLER",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85"},
  {id:102,title:"Everyday Smart Watch",category:"wearables",label:"WEARABLES",price:249,oldPrice:299,rating:"4.8",reviews:512,badge:"POPULAR",image:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=85"},
  {id:103,title:"Performance Gaming Laptop",category:"gaming",label:"TECH",price:1299,oldPrice:1499,rating:"4.9",reviews:210,badge:"EDITOR'S PICK",image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=85"},
  {id:104,title:"Everyday Essential Hoodie",category:"fashion",label:"STYLE",price:68,oldPrice:89,rating:"4.7",reviews:89,badge:"JUST IN",image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=85"},
  {id:105,title:"Minimal Desk Speaker",category:"home",label:"HOME",price:119,oldPrice:149,rating:"4.8",reviews:178,badge:"",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=85"},
  {id:106,title:"Quiet Comfort Earbuds",category:"audio",label:"AUDIO",price:99,oldPrice:129,rating:"4.9",reviews:267,badge:"GREAT VALUE",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=800&q=85"}
];
const TESTIMONIALS = [
  {name:"Sophia C.",role:"Verified shopper",quote:"The whole experience feels considered. Found exactly what I wanted, and browsing was genuinely enjoyable.",avatar:"https://randomuser.me/api/portraits/women/68.jpg"},
  {name:"James W.",role:"Verified shopper",quote:"Great selection and a refreshingly simple shopping experience. The product details made choosing easy.",avatar:"https://randomuser.me/api/portraits/men/32.jpg"},
  {name:"Elena R.",role:"Verified shopper",quote:"Love the clean look and the curated picks. It feels less like scrolling through a catalogue and more like discovering.",avatar:"https://randomuser.me/api/portraits/women/44.jpg"}
];
const state={filter:"all",query:"",cart:[],wishlist:new Set(),dark:false};
const $=id=>document.getElementById(id);
const money=value=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(value);

function renderCategories(){
  $("categoryGrid").innerHTML=CATEGORIES.map(c=>`<button class="category-card" type="button" data-category="${c.id}"><span class="category-icon"><i class="fa-solid ${c.icon}"></i></span><b>${c.name}</b><span>${c.count}</span></button>`).join("");
  $("categoryGrid").querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>setFilter(button.dataset.category)));
}
function visibleProducts(){
  return PRODUCTS.filter(p=>(state.filter==="all"||p.category===state.filter||state.filter==="accessories"&&p.category==="fashion")&&(`${p.title} ${p.category} ${p.label}`.toLowerCase().includes(state.query)));
}
function renderProducts(){
  const items=visibleProducts();
  $("resultsCount").textContent=`${String(items.length).padStart(2,"0")} products`;
  $("productGrid").hidden=!items.length;
  $("emptyState").hidden=!!items.length;
  $("productGrid").innerHTML=items.map(p=>`<article class="product-card">
    <div class="product-visual"><img src="${p.image}" alt="${p.title}" loading="lazy">${p.badge?`<span class="product-badge">${p.badge}</span>`:""}<button class="heart-button ${state.wishlist.has(p.id)?"is-saved":""}" data-wish="${p.id}" aria-label="${state.wishlist.has(p.id)?"Remove from":"Add to"} wishlist"><i class="${state.wishlist.has(p.id)?"fa-solid":"fa-regular"} fa-heart"></i></button></div>
    <div class="product-info"><div class="product-category">${p.label}</div><h3 class="product-title">${p.title}</h3><div class="product-rating"><i class="fa-solid fa-star"></i> ${p.rating} <span>(${p.reviews} reviews)</span></div><div class="product-bottom"><div><span class="product-price">${money(p.price)}</span><span class="old-price">${money(p.oldPrice)}</span></div><button class="add-button" data-add="${p.id}" aria-label="Add ${p.title} to bag"><i class="fa-solid fa-plus"></i></button></div></div>
  </article>`).join("");
  $("productGrid").querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
  $("productGrid").querySelectorAll("[data-wish]").forEach(b=>b.addEventListener("click",()=>toggleWishlist(Number(b.dataset.wish))));
}
function renderTestimonials(){
  $("testimonialList").innerHTML=TESTIMONIALS.map(t=>`<article class="testimonial-card"><div class="testimonial-stars">★★★★★</div><blockquote>“${t.quote}”</blockquote><div class="testimonial-person"><img src="${t.avatar}" alt=""><div><b>${t.name}</b><small>${t.role}</small></div></div></article>`).join("");
}
function setFilter(filter){
  state.filter=filter;
  document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("active",b.dataset.filter===filter));
  renderProducts();
  $("products").scrollIntoView({behavior:"smooth",block:"start"});
}
function addToCart(id){
  const item=state.cart.find(p=>p.id===id);
  if(item)item.quantity++;else state.cart.push({id,quantity:1});
  renderCart();
  showToast(`${PRODUCTS.find(p=>p.id===id).title} added to your bag`);
}
function removeFromCart(id){state.cart=state.cart.filter(p=>p.id!==id);renderCart();}
function renderCart(){
  const count=state.cart.reduce((sum,p)=>sum+p.quantity,0);
  const total=state.cart.reduce((sum,item)=>sum+PRODUCTS.find(p=>p.id===item.id).price*item.quantity,0);
  $("cartCount").textContent=count;
  $("drawerItemCount").textContent=`(${count})`;
  $("cartSubtotal").textContent=money(total);
  $("cartItems").innerHTML=state.cart.length?state.cart.map(item=>{const p=PRODUCTS.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.title}</h4><p>${item.quantity} × ${money(p.price)}</p></div><button data-remove="${p.id}" aria-label="Remove ${p.title}"><i class="fa-solid fa-trash-can"></i></button></div>`;}).join(""):`<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><h3>Your bag is taking a break.</h3><p>Add something lovely to get started.</p></div>`;
  $("cartItems").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>removeFromCart(Number(b.dataset.remove))));
}
function toggleWishlist(id){
  if(state.wishlist.has(id)){state.wishlist.delete(id);showToast("Removed from your wishlist");}
  else{state.wishlist.add(id);showToast("Saved to your wishlist");}
  $("wishlistCount").textContent=state.wishlist.size;
  renderProducts();
}
function openCart(){ $("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("closeCart").focus();}
function closeCart(){ $("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow="";}
let toastTimer;
function showToast(message){const toast=$("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
function init(){
  renderCategories();renderProducts();renderTestimonials();renderCart();
  $("filterPills").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(button)setFilter(button.dataset.filter);});
  $("productSearch").addEventListener("input",e=>{state.query=e.target.value.trim().toLowerCase();renderProducts();});
  $("clearSearch").addEventListener("click",()=>{$("productSearch").value="";state.query="";state.filter="all";document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));renderProducts();});
  $("showAllProducts").addEventListener("click",e=>{e.preventDefault();state.filter="all";state.query="";$("productSearch").value="";document.querySelectorAll(".filter-pill").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));renderProducts();});
  $("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("drawerBackdrop").addEventListener("click",closeCart);
  $("checkoutButton").addEventListener("click",()=>showToast("Checkout is a demo feature and is not connected yet."));
  $("wishlistShortcut").addEventListener("click",()=>{state.filter="all";state.query="";$("productSearch").value="";renderProducts();showToast(state.wishlist.size?`You saved ${state.wishlist.size} item(s) — look for the heart icons`:"Your wishlist is empty");$("products").scrollIntoView({behavior:"smooth"});});
  $("themeToggle").addEventListener("click",()=>{state.dark=!state.dark;document.body.classList.toggle("dark",state.dark);$("themeToggle").innerHTML=state.dark?'<i class="fa-regular fa-sun"></i>':'<i class="fa-regular fa-moon"></i>';});
  $("menuToggle").addEventListener("click",()=>{$("mobileNav").classList.toggle("open");});
  $("mobileNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mobileNav").classList.remove("open")));
  $("newsletterForm").addEventListener("submit",e=>{e.preventDefault();const email=$("newsEmail").value.trim();$("newsletterMessage").textContent=`Thanks — ${email} is on the list!`;e.target.reset();});
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("productSearch").focus();}if(e.key==="Escape")closeCart();});
}
document.addEventListener("DOMContentLoaded",init);
