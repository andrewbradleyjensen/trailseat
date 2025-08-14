/* ========== TrailSeat™ Storefront JS ========== */
const STORE_KEY = "trailseat_cart_v1";
const CURRENCY = "USD";

// Basic product catalog
const PRODUCTS = [
  { id: "trailseat-original-black", name: "TrailSeat™ Original", price: 129.00, color: "Black", capacity: "24L", img: "img/backpack1.svg" },
  { id: "trailseat-original-forest", name: "TrailSeat™ Original", price: 129.00, color: "Forest", capacity: "24L", img: "img/backpack2.svg" },
  { id: "trailseat-pro-graphite", name: "TrailSeat™ Pro", price: 159.00, color: "Graphite", capacity: "28L", img: "img/backpack3.svg" },
  { id: "trailseat-mini-sky", name: "TrailSeat™ Mini", price: 109.00, color: "Sky", capacity: "18L", img: "img/backpack4.svg" },
];

// Utilities
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
const fmt = (n) => new Intl.NumberFormat(undefined, { style: "currency", currency: CURRENCY }).format(n);

// Cart helpers
function getCart(){
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { return []; }
}
function saveCart(cart){ localStorage.setItem(STORE_KEY, JSON.stringify(cart)); }
function findProduct(id){ return PRODUCTS.find(p => p.id === id); }

function addToCart(id, qty=1){
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id);
  if(idx > -1){ cart[idx].qty += qty; }
  else { cart.push({ id, qty }); }
  saveCart(cart);
  updateCartCount();
}

function setQty(id, qty){
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id);
  if(idx > -1){
    cart[idx].qty = Math.max(1, qty|0);
    saveCart(cart);
  }
}

function removeFromCart(id){
  saveCart(getCart().filter(i => i.id !== id));
}

function cartTotals(){
  const cart = getCart();
  let subtotal = 0;
  for(const item of cart){
    const p = findProduct(item.id);
    if(!p) continue;
    subtotal += p.price * item.qty;
  }
  const shipping = subtotal > 150 ? 0 : (subtotal > 0 ? 8 : 0);
  const tax = subtotal * 0.07; // demo tax 7%
  const total = subtotal + tax + shipping;
  return { subtotal, shipping, tax, total };
}

function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((n, i) => n + i.qty, 0);
  $$(".cart-count").forEach(el => el.textContent = count);
}

// Renderers
function renderProductGrid(){
  const grid = $("#product-grid");
  if(!grid) return;
  grid.innerHTML = PRODUCTS.map(p => `
    <div class="card product-card">
      <img src="${p.img}" alt="${p.name} – ${p.color}" loading="lazy">
      <div class="product-name">${p.name} <span style="color:#a7b2c8">• ${p.color}</span></div>
      <div class="meta">${p.capacity} • Folds to chair in 3s</div>
      <div class="product-price">${fmt(p.price)}</div>
      <button class="btn primary" data-id="${p.id}">Add to Cart</button>
    </div>
  `).join("");
  $$("#product-grid .btn").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(btn.dataset.id, 1);
      btn.classList.add("pulse");
      setTimeout(()=>btn.classList.remove("pulse"), 1200);
    });
  });
}

function renderCart(){
  const tbody = $("#cart-body");
  const empty = $("#cart-empty");
  const summary = $("#cart-summary");
  if(!tbody) return;
  const cart = getCart();
  if(cart.length === 0){
    empty.style.display = "block";
    summary.style.display = "none";
    tbody.innerHTML = "";
    updateCartCount();
    return;
  }
  empty.style.display = "none";
  summary.style.display = "block";
  tbody.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    const line = p.price * item.qty;
    return `
      <tr>
        <td style="width:72px"><img src="${p.img}" alt="${p.name}" style="width:64px;height:64px"></td>
        <td>
          <div style="font-weight:800">${p.name}</div>
          <div class="meta">${p.color} • ${p.capacity}</div>
        </td>
        <td>${fmt(p.price)}</td>
        <td>
          <div class="qty">
            <button aria-label="Decrease" data-dec="${item.id}">−</button>
            <input type="number" min="1" value="${item.qty}" data-qty="${item.id}" />
            <button aria-label="Increase" data-inc="${item.id}">+</button>
          </div>
        </td>
        <td>${fmt(line)}</td>
        <td><button class="btn" data-remove="${item.id}">Remove</button></td>
      </tr>
    `;
  }).join("");

  // Listeners
  $$("button[data-dec]").forEach(b => b.addEventListener("click", ()=>{ const id=b.dataset.dec; const c=getCart(); const it=c.find(i=>i.id===id); if(it){ it.qty=Math.max(1,it.qty-1); saveCart(c); renderCart(); } }));
  $$("button[data-inc]").forEach(b => b.addEventListener("click", ()=>{ const id=b.dataset.inc; const c=getCart(); const it=c.find(i=>i.id===id); if(it){ it.qty=it.qty+1; saveCart(c); renderCart(); } }));
  $$("input[data-qty]").forEach(inp => inp.addEventListener("change", ()=>{ setQty(inp.dataset.qty, parseInt(inp.value,10)); renderCart(); }));
  $$("button[data-remove]").forEach(b => b.addEventListener("click", ()=>{ removeFromCart(b.dataset.remove); renderCart(); }));

  const t = cartTotals();
  $("#sum-sub").textContent = fmt(t.subtotal);
  $("#sum-ship").textContent = t.shipping === 0 ? "Free" : fmt(t.shipping);
  $("#sum-tax").textContent = fmt(t.tax);
  $("#sum-total").textContent = fmt(t.total);
  updateCartCount();
}

function initNav(){
  updateCartCount();
  const cartLinks = $$(".go-cart");
  cartLinks.forEach(a => a.addEventListener("click", (e)=>{
    e.preventDefault();
    window.location.href = "cart.html";
  }));
}

document.addEventListener("DOMContentLoaded", ()=>{
  initNav();
  renderProductGrid();
  renderCart();
});
