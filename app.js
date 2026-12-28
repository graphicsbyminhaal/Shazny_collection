const $ = id => document.getElementById(id);
const load = k => { try { return JSON.parse(localStorage.getItem(k)) || [] } catch { return [] } };
const save = () => { try { localStorage.cart = JSON.stringify(cart); localStorage.wish = JSON.stringify(wish) } catch {} count() };
let cart = load("cart").filter(i => find(i.id)), wish = load("wish").filter(find);
function find(id){ return PRODUCTS.find(p => p.id === id) }
const money = n => n == null ? "Price on request" : "PKR " + n.toLocaleString("en-PK");
const wa = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
const link = p => location.href.split("#")[0] + "#p-" + p.id;
const count = () => { $("cn").textContent = cart.reduce((a,i) => a+i.qty, 0); $("wn").textContent = wish.length };
const total = () => cart.some(i => find(i.id).price == null) ? "To be confirmed" : money(cart.reduce((a,i) => a+find(i.id).price*i.qty, 0));
const lines = () => cart.map(i => { const p = find(i.id); return `${p.name}, size ${i.size}, ${i.color}, qty ${i.qty}, ${money(p.price)}\n${link(p)}` }).join("\n");
const show = html => { $("box").innerHTML = html; if (!$("dlg").open) $("dlg").showModal() };

function render(){
  const q = $("q").value.toLowerCase(), c = $("cat").value, s = $("size").value, m = +$("max").value;
  const list = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) && (!c || p.cats.includes(c)) && (!s || p.sizes.includes(s)) && (!m || (p.price != null && p.price <= m)));
  $("grid").innerHTML = list.map(p => `<article class="card"><img src="${p.image}" alt="${p.name}" onclick="openProduct('${p.id}')">
    <h3>${p.name}</h3><p><b>${money(p.price)}</b></p><button onclick="openProduct('${p.id}')">Choose size</button><button onclick="toggleWish('${p.id}')" aria-label="Wishlist">${wish.includes(p.id)?"♥":"♡"}</button></article>`).join("")
    || "<p>No outfits match. Clear a filter to see more.</p>";
}
function pick(cat){ $("cat").value = cat; render(); location.hash = "shop" }
function toggleWish(id){ wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish,id]; save(); render() }
function openWish(){ show("<h3>Wishlist</h3>" + (wish.map(id => `<div class="row">${find(id).name}<button onclick="openProduct('${id}')">View</button></div>`).join("") || "<p>Tap ♡ on an outfit to save it.</p>")) }
function openProduct(id){
  const p = find(id), opts = a => a.map(x => `<option>${x}</option>`).join("");
  show(`<img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p><b>${money(p.price)}</b><br>${p.desc}<br>${p.fabric}<br>${p.stock}</p>
  <p>Size <select id="ps">${opts(p.sizes)}</select> Colour <select id="pc">${opts(p.colors)}</select> Qty <input id="pq" type="number" value="1" min="1" style="width:70px"></p>
  <button class="btn" onclick="add('${id}')">Add to bag</button> <button class="btn" onclick="add('${id}',true)">Buy now</button> <button class="btn line" onclick="ask('${id}')">Order on WhatsApp</button> <button class="btn line" onclick="ask('${id}',true)">Ask about this</button>`);
}
const qty = () => Math.max(1, Math.floor(+$("pq").value) || 1);
function add(id, buy){
  const size = $("ps").value, color = $("pc").value, old = cart.find(i => i.id===id && i.size===size && i.color===color);
  old ? old.qty += qty() : cart.push({id,size,color,qty:qty()}); save(); buy ? checkout() : openCart();
}
function ask(id, question){
  const p = find(id), t = p.price == null ? "To be confirmed" : money(p.price*qty());
  open(wa(`${question?"Product inquiry":"I would like to order"}: ${p.name}\nPrice: ${money(p.price)}\nSize: ${$("ps").value}\nQuantity: ${qty()}\nTotal: ${t}\n${link(p)}`));
}
function change(n,d){ cart[n].qty += d; if (cart[n].qty < 1) cart.splice(n,1); save(); openCart() }
function openCart(){
  show("<h3>Your bag</h3>" + (cart.length ? cart.map((i,n) => `<div class="row"><span>${find(i.id).name} (${i.size})</span><span><button onclick="change(${n},-1)">−</button> ${i.qty} <button onclick="change(${n},1)">+</button> <button onclick="change(${n},-${i.qty})">Remove</button></span></div>`).join("") + `<p>Total: <b>${total()}</b></p><button class="btn" onclick="checkout()">Checkout</button>` : "<p>Your bag is empty.</p>"));
}
function checkout(){
  show(`<h3>Delivery details</h3><p>Total: ${total()} (delivery charges to be confirmed)</p><form onsubmit="order(event)">
  <input name="name" placeholder="Full name" required><input name="phone" type="tel" placeholder="Phone number" required><input name="email" type="email" placeholder="Email" required><input name="city" placeholder="City" required><textarea name="address" placeholder="Complete delivery address" required></textarea><textarea name="notes" placeholder="Order notes (optional)"></textarea>
  <select name="pay" onchange="$('how').textContent=info(this.value)"><option>Cash on Delivery</option><option>Raast</option><option>Bank Transfer</option></select><p id="how">${info("Cash on Delivery")}</p><button class="btn">Send order on WhatsApp</button></form>`);
}
const info = m => m==="Raast" ? `Raast: ${SHOP.raast}. Wait for us to confirm the total, pay, then attach your receipt in WhatsApp.` : m==="Bank Transfer" ? `${SHOP.bank}. Wait for us to confirm the total, pay, then attach your receipt in WhatsApp.` : "Pay in cash when your order arrives.";
function order(e){
  e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
  const url = wa(`New order\n${lines()}\nTotal: ${total()}\n\nName: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\nCity: ${f.city}\nAddress: ${f.address}\nNotes: ${f.notes}\nPayment: ${f.pay}`);
  open(url);
  show(`<h3>One more step</h3><p>Press send in WhatsApp. Your order is pending until we reply to confirm it.</p><p><a class="btn" target="_blank" href="${url}">Open WhatsApp again</a></p>`);
}
function sendReview(e){ e.preventDefault(); const f = new FormData(e.target); open(wa(`Review from ${f.get("n")} (${f.get("s")}): ${f.get("t")}`)) }

const cats = ["Casual Wear","Formal Wear","Party Wear","Luxury Pret","Everyday Wear","New Arrivals"];
$("cat").innerHTML = `<option value="">All categories</option>` + cats.map(c => `<option>${c}</option>`).join("");
$("size").innerHTML = `<option value="">All sizes</option>` + ["XS","S","M","L","XL"].map(c => `<option>${c}</option>`).join("");
$("circles").innerHTML = cats.slice(0,5).map(c => `<button onclick="pick('${c}')"><img src="${PRODUCTS.find(p => p.cats.includes(c)).image}" alt=""><br>${c}</button>`).join("");
$("nav").innerHTML = `<a href="#home">Home</a><a href="#shop" onclick="pick('')">Shop All</a>` + ["New Arrivals","Casual Wear","Formal Wear","Party Wear"].map(c => `<a href="#shop" onclick="pick('${c}')">${c}</a>`).join("") + `<a href="#about">About Us</a><a href="#store">Visit Our Store</a><a href="#contact">Contact Us</a>`;
["q","cat","size","max"].forEach(i => $(i).oninput = render);
$("info").textContent = `${SHOP.address}. Hours: ${SHOP.hours}. WhatsApp: +${SHOP.whatsapp}`;
$("map").src = `https://maps.google.com/maps?q=${encodeURIComponent(SHOP.mapQuery)}&output=embed`;
$("dir").href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SHOP.mapQuery)}`;
$("wa").href = wa("Hello Shanzy Collection, I need help.");
$("social").innerHTML = `<a href="${SHOP.instagram}" target="_blank">Instagram</a> &nbsp; <a href="${SHOP.tiktok}" target="_blank">TikTok</a> &nbsp; <a href="https://wa.me/${SHOP.whatsapp}" target="_blank">WhatsApp</a>`;
render(); count();
const deep = find(location.hash.slice(3)); if (location.hash.startsWith("#p-") && deep) openProduct(deep.id);
