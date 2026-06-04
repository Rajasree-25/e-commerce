/* script3.js — catalog, cart, toast, filters, and UI glue */

/* ===== Sample product data (you can edit / extend) ===== */
let products = [
  {
    id: 1, name: "Smartphone", price: 29999, category: "Smartphones & Accessories",
    image: "images/smartphone.jpg",
    images: ["images/smartphone.jpg", "images/smartphone2.jpg"],
    description: "Latest smartphone with 5G support.",
    specs: {"Brand":"TechOne","Model":"T1 5G","Display":"6.5-inch AMOLED","RAM":"8GB"},
    rating: 4.5,
    reviews: [{user:"Rahul",rating:5,comment:"Great performance!",date:"2023-01-20"}],
    stock:25
  },
  {
    id: 2, name: "Laptop", price: 54999, category: "Laptops & Computers",
    image: "images/laptop.jpg",
    images: ["images/laptop.jpg"],
    description: "High-performance laptop with Intel i7.",
    specs: {"Brand":"CompTech","Model":"ProBook X","RAM":"16GB"},
    rating: 4.4, reviews:[{user:"Sanjay",rating:4,comment:"Fast for work",date:"2023-03-05"}], stock:18
  },
  {
    id: 3, name: "MacBook Air M2", price: 92990, category: "Laptops & Computers",
    image: "images/macbookm2.jpg",
    images: ["images/macbookm2.jpg"], description: "Ultra-thin MacBook Air with M2 chip.",
    specs: {"Brand":"Apple","Model":"MacBook Air M2","RAM":"8GB"}, rating:4.9, reviews:[{user:"DesignerPro",rating:5,comment:"Perfect for design",date:"2023-04-01"}], stock:12
  },
  {
    id: 5, name: "Sony WH-1000XM4", price: 24990, category: "Headphones & Earbuds",
    image: "images/headset.jpg", images: ["images/headset.jpg"], description: "Sony noise-canceling headphones.",
    specs: {"Brand":"Sony","Model":"WH-1000XM4"}, rating:4.8, reviews:[], stock:40
  },
  {
    id: 7, name: "Nike Air Max", price: 9999, category: "Fashion",
    image: "images/nikeshoes.jpg", images: ["images/nikeshoes.jpg"], description: "Nike Air Max shoes.", specs: {"Brand":"Nike"}, rating:4.7, reviews:[], stock:50
  },
  {
    id: 8, name: "Harry Potter Series", price: 1499, category: "Books",
    image: "images/harrypotter.jpg", images: ["images/harrypotter.jpg"], description: "Complete Harry Potter series.", specs: {"Author":"J.K. Rowling"}, rating:5.0, reviews:[], stock:100
  }
];

/* Persist products in localStorage so product.html can read them */
localStorage.setItem('allProducts', JSON.stringify(products));

/* ===== Utilities ===== */
function showToast(message){
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = message;
  document.body.appendChild(t);
  // show
  setTimeout(()=>t.classList.add('show'), 10);
  // hide
  setTimeout(()=>{
    t.classList.remove('show');
    setTimeout(()=>document.body.removeChild(t), 300);
  }, 2000);
}

/* ===== Cart Handling ===== */
let cart = JSON.parse(localStorage.getItem('cart')||'[]');

function updateCartUI(){
  document.getElementById('cart-count').textContent = cart.reduce((s,i)=>s+(i.quantity||1),0);
  document.getElementById('nav-cart-count').textContent = cart.reduce((s,i)=>s+(i.quantity||1),0);
  const total = cart.reduce((sum, item)=> sum + (item.price * (item.quantity||1)), 0);
  document.getElementById('total-price').textContent = total.toLocaleString('en-IN');
  document.getElementById('cart-count').textContent = cart.length;
  localStorage.setItem('cart', JSON.stringify(cart));
}

/* Add product to cart by id */
function addToCart(id, qty = 1){
  const p = products.find(x=>x.id===id);
  if(!p){ showToast('Product not found'); return; }
  const existing = cart.find(i=>i.id===id);
  if(existing) existing.quantity = (existing.quantity||1) + qty;
  else cart.push({...p, quantity: qty});
  updateCartUI();
  showToast('Added to cart');
}

/* Clear cart */
function clearCart(){
  cart = [];
  updateCartUI();
  showToast('Cart cleared');
}

/* Checkout */
function checkout(){
  if(cart.length===0){ showToast('Your cart is empty'); return; }
  // Demo-only: show toast and clear cart
  const total = cart.reduce((sum, p)=> sum + (p.price * (p.quantity||1)), 0);
  showToast(`Order placed — ₹${total.toLocaleString('en-IN')}`);
  cart = []; updateCartUI();
}

/* ===== Product listing UI ===== */
function formatPrice(num){ return '₹' + num.toLocaleString('en-IN'); }

function loadProducts(filtered = products){
  const container = document.getElementById('product-list');
  if(!container) return;
  container.innerHTML = '';
  filtered.forEach(p=>{
    const card = document.createElement('div'); card.className = 'product';
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>${formatPrice(p.price)}</p>
      <div style="margin-top:8px">
        <button class="btn-primary" onclick="viewDetails(${p.id})">View</button>
        <button class="btn-ghost" onclick="addToCart(${p.id},1)">Add</button>
      </div>
    `;
    container.appendChild(card);
  });
}

/* View details -> navigate to product.html?id= */
function viewDetails(id){
  window.location.href = `product.html?id=${id}`;
}

/* Filters and sorting */
function filterProducts(){
  const search = document.getElementById('search').value.toLowerCase();
  const category = document.getElementById('category-filter').value;
  const filtered = products.filter(p=>{
    return (p.name.toLowerCase().includes(search) || p.description?.toLowerCase().includes(search))
           && (category === '' || p.category === category);
  });
  loadProducts(filtered);
}

function sortProducts(){
  products = products.sort((a,b)=>a.price-b.price);
  loadProducts(products);
  showToast('Sorted by price (low → high)');
}

/* Subscription & booking */
function subscribe(plan){
  showToast(`Subscribed to ${plan}`);
}
function bookAppointment(){
  const date = document.getElementById('appointment-date')?.value;
  if(!date) { showToast('Select a date'); return; }
  showToast(`Appointment booked for ${date}`);
}

/* ===== Init on load ===== */
window.addEventListener('load', ()=>{
  // set year
  const y = new Date().getFullYear(); const el = document.getElementById('year'); if(el) el.textContent = y;
  // initial render
  loadProducts();
  updateCartUI();
});
