/* Stride front-end interactions — native ES module-free JavaScript */
const products = [
 {id:1,name:"Velocity Pro",category:"Shoes",price:289,salePrice:239,image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",tag:"BEST SELLER",description:"A responsive everyday running shoe with a cushioned ride and a lightweight feel. Made for steady miles, quick sessions and the journey in between."},
 {id:2,name:"Aero Runner",category:"Shoes",price:359,image:"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=900&q=85",tag:"NEW",description:"A versatile training shoe with a supportive fit and a clean, understated look. Ready for gym sessions and everyday movement."},
 {id:3,name:"Core Training Tee",category:"Apparel",price:79,salePrice:59,image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",tag:"EVERYDAY",description:"A soft, breathable training tee designed to move with you. An easy layer for warm-ups, workouts and rest days."},
 {id:4,name:"Flex Performance Set",category:"Apparel",price:139,image:"https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85",tag:"POPULAR",description:"Comfortable performance essentials with a flexible fit, designed to support your movement from warm-up to cool-down."},
 {id:5,name:"Power Grip Bottle",category:"Equipment",price:35,image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",tag:"ESSENTIAL",description:"A practical hydration bottle with an easy-grip shape. Keep water close during training, commutes and outdoor adventures."},
 {id:6,name:"Training Mat",category:"Equipment",price:89,salePrice:69,image:"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=85",tag:"STUDIO PICK",description:"A supportive training mat for mobility, stretching and floor workouts. A simple essential for your home training space."}
];
const money = n => `${n.toFixed(0)} DT`;
const currentPrice = p => p.salePrice || p.price;
const responsivePicture = (p) => {
  const image400 = p.image.replace('w=900', 'w=400').replace('q=85', 'q=80');
  const image800 = p.image.replace('w=900', 'w=800').replace('q=85', 'q=80');
  const webp400 = image400 + '&fm=webp';
  const webp800 = image800 + '&fm=webp';
  const jpg400 = image400 + '&fm=jpg';
  const jpg800 = image800 + '&fm=jpg';
  return `<picture><source type="image/webp" srcset="${webp400} 400w, ${webp800} 800w" sizes="(min-width: 64rem) 17rem, (min-width: 48rem) 15rem, (min-width: 40rem) 45vw, 100vw"><img src="${jpg400}" srcset="${jpg400} 400w, ${jpg800} 800w" sizes="(min-width: 64rem) 17rem, (min-width: 48rem) 15rem, (min-width: 40rem) 45vw, 100vw" alt="${p.name}" width="400" height="300" loading="lazy"></picture>`;
};
const productCard = p => `<article class="product-card"><a class="product-card__visual" href="product.html?id=${p.id}" aria-label="View ${p.name}">${responsivePicture(p)}<span class="product-card__tag">${p.salePrice ? "PROMOTION" : p.tag}</span></a><div class="product-card__info"><div><p class="product-card__category">${p.category}</p><a class="product-card__name" href="product.html?id=${p.id}">${p.name}</a></div><span class="product-card__price">${p.salePrice ? `<span class="old-price">${money(p.price)}</span> ` : ""}${money(currentPrice(p))}</span></div><div class="product-card__bottom"><span class="product-card__category">Designed to move</span><button class="add-button" data-add="${p.id}" type="button">+ Add to bag</button></div></article>`;
function renderCards(target, list){if(target) target.innerHTML=list.map(productCard).join("");}
function getBag(){try{return JSON.parse(localStorage.getItem("strideBag")||"[]")}catch{return []}}
function saveBag(bag){localStorage.setItem("strideBag",JSON.stringify(bag));updateBagCount()}
function updateBagCount(){const count=getBag().reduce((sum,item)=>sum+item.qty,0);document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count)}
function addToBag(id){const bag=getBag();const found=bag.find(item=>item.id===id);if(found)found.qty++;else bag.push({id,qty:1});saveBag(bag);const button=document.querySelector(`[data-add="${id}"]`);if(button){button.textContent="Added ✓";setTimeout(()=>button.textContent="+ Add to bag",1200)}}
function initNavigation(){const toggle=document.querySelector(".nav-toggle"),nav=document.querySelector(".nav");if(!toggle||!nav)return;toggle.addEventListener("click",()=>{const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});}
function initTheme(){const button=document.querySelector(".theme-toggle");const saved=localStorage.getItem("strideTheme");if(saved==="dark")document.documentElement.dataset.theme="dark";button?.addEventListener("click",()=>{const dark=document.documentElement.dataset.theme!=="dark";if(dark)document.documentElement.dataset.theme="dark";else delete document.documentElement.dataset.theme;localStorage.setItem("strideTheme",dark?"dark":"light")});}
function initShop(){const target=document.querySelector("#shop-products");if(!target)return;let category=new URLSearchParams(location.search).get("category")||"All";const sort=document.querySelector("#sort-products");const filters=[...document.querySelectorAll("[data-filter]")];function update(){filters.forEach(b=>{const active=b.dataset.filter===category;b.classList.toggle("is-active",active);b.setAttribute("aria-pressed",String(active))});let list=products.filter(p=>category==="All"||p.category===category);if(sort.value==="low")list.sort((a,b)=>currentPrice(a)-currentPrice(b));if(sort.value==="high")list.sort((a,b)=>currentPrice(b)-currentPrice(a));renderCards(target,list);document.querySelector("#result-count").textContent=`Showing ${list.length} ${list.length===1?"product":"products"}`;}filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.filter;update()}));sort.addEventListener("change",update);update();}
function initProduct(){const root=document.querySelector("#product-detail");if(!root)return;const id=Number(new URLSearchParams(location.search).get("id"))||1;const p=products.find(item=>item.id===id)||products[0];document.title=`${p.name} — Stride`;root.innerHTML=`<div class="product-detail__image"><img src="${p.image}" alt="${p.name}"></div><div class="product-detail__copy"><p class="eyebrow">${p.category.toUpperCase()} / STRIDE COLLECTION</p><h1>${p.name}</h1><p class="product-detail__price">${p.salePrice ? `<span class="old-price">${money(p.price)}</span> ` : ""}${money(currentPrice(p))}</p><p class="product-detail__description">${p.description}</p><div class="product-detail__meta"><span>✓ Selected for comfort</span><span>✓ Everyday performance</span></div><button class="button button--primary" data-add="${p.id}" type="button">Add to bag <span>↗</span></button><p class="form-message">Demo store: no real payment or order is processed.</p></div>`;}
function initForms(){document.querySelectorAll("[data-demo-form]").forEach(form=>form.addEventListener("submit",e=>{e.preventDefault();form.querySelector(".form-message").textContent="Thanks for joining the Stride community! (Demo confirmation)";form.reset()}));const form=document.querySelector("#contact-form");form?.addEventListener("submit",e=>{e.preventDefault();document.querySelector("#contact-message").textContent="Thanks! Your message has been recorded in this demo. No data was sent to a server.";form.reset()});}
document.addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(button)addToBag(Number(button.dataset.add))});
document.addEventListener("DOMContentLoaded",()=>{initNavigation();initTheme();updateBagCount();renderCards(document.querySelector("#featured-products"),products.slice(0,3));initShop();initProduct();initForms();});


function renderBag(){
 const target=document.querySelector("#bag-items");
 if(!target)return;
 const bag=getBag();
 const itemCount=bag.reduce((sum,item)=>sum+item.qty,0);
 const subtotal=bag.reduce((sum,item)=>{const p=products.find(product=>product.id===item.id);return sum+(p?currentPrice(p)*item.qty:0)},0);
 const countEl=document.querySelector("#bag-item-count");
 if(countEl)countEl.textContent=`${itemCount} ${itemCount===1?"item":"items"} in your bag`;
 document.querySelector("#bag-subtotal").textContent=money(subtotal);
 document.querySelector("#bag-total").textContent=money(subtotal);
 document.querySelector("#checkout-demo").disabled=bag.length===0;
 if(!bag.length){
   target.innerHTML=`<div class="bag-empty"><p class="eyebrow">NOTHING HERE YET</p><h2>Your bag is taking a rest.</h2><p>Explore the collection and find something that gets you moving.</p><a class="button button--primary" href="shop.html">Explore the shop ↗</a></div>`;
   return;
 }
 target.innerHTML=bag.map(item=>{
   const p=products.find(product=>product.id===item.id);if(!p)return "";
   return `<article class="bag-item"><a class="bag-item__image" href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a><div><p class="bag-item__category">${p.category}</p><a class="bag-item__name" href="product.html?id=${p.id}">${p.name}</a><p class="bag-item__price">${p.salePrice ? `<span class="old-price">${money(p.price)}</span> ` : ""}${money(currentPrice(p))}</p><div class="bag-item__controls"><button class="qty-button" data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity of ${p.name}">−</button><span class="qty-value" aria-label="Quantity">${item.qty}</span><button class="qty-button" data-qty="${p.id}" data-change="1" aria-label="Increase quantity of ${p.name}">+</button><button class="remove-button" data-remove="${p.id}" type="button">Remove</button></div></div><strong class="bag-item__total">${money(currentPrice(p)*item.qty)}</strong></article>`;
 }).join("");
}
function changeBagQuantity(id,change){
 const bag=getBag();const item=bag.find(entry=>entry.id===id);if(!item)return;
 item.qty+=change;const next=item.qty<=0?bag.filter(entry=>entry.id!==id):bag;
 saveBag(next);renderBag();
}
function removeBagItem(id){saveBag(getBag().filter(item=>item.id!==id));renderBag();}

document.addEventListener("click",e=>{
 const qty=e.target.closest("[data-qty]");if(qty){changeBagQuantity(Number(qty.dataset.qty),Number(qty.dataset.change));return;}
 const remove=e.target.closest("[data-remove]");if(remove)removeBagItem(Number(remove.dataset.remove));
});
document.addEventListener("DOMContentLoaded",()=>{
 renderBag();
 document.querySelector("#checkout-demo")?.addEventListener("click",()=>{alert("This is a front-end demo. Checkout is not connected.");});
});
