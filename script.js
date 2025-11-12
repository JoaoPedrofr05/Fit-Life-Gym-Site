// script.js — basic interactions for Fit Life Gym site
document.addEventListener('DOMContentLoaded', function(){
  // Year placeholders
  const years = ['year','year2','year3','year4','year5','year6','year7'];
  years.forEach(id => { const el = document.getElementById(id); if(el) el.textContent = new Date().getFullYear(); });

  // Mobile menu toggle
  const mobileBtns = document.querySelectorAll('.btn-toggle');
  mobileBtns.forEach(b => {
    b.addEventListener('click', () => {
      const nav = document.querySelector('.main-nav');
      if(nav.style.display === 'flex') nav.style.display = '';
      else nav.style.display = 'flex';
    });
  });

  // Newsletter
  const newsForm = document.getElementById('newsletterForm');
  if(newsForm) newsForm.addEventListener('submit', e => { e.preventDefault(); alert('Obrigado por assinar!'); newsForm.reset(); });

  // Contact form (fake)
  const contactForm = document.getElementById('contactForm');
  if(contactForm) contactForm.addEventListener('submit', e => { e.preventDefault(); alert('Mensagem enviada. Entraremos em contato em breve!'); contactForm.reset(); });

  // Products data (store)
  const products = [
    {id:1, name:'Camiseta Fit Life', price:49.9, img:'https://images.unsplash.com/photo-1520975688163-3c7f6f3d1b6a?q=80&w=800&auto=format&fit=crop'},
    {id:2, name:'Pré-treino 300g', price:119.9, img:'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop'},
    {id:3, name:'Creatina 200g', price:69.9, img:'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=800&auto=format&fit=crop'},
    {id:4, name:'Garrafinha', price:29.9, img:'https://images.unsplash.com/photo-1526481280698-144b4f9c4f7b?q=80&w=800&auto=format&fit=crop'},
    {id:5, name:'Shorts Treino', price:79.9, img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop'},
    {id:6, name:'Whey Protein 1kg', price:199.9, img:'https://images.unsplash.com/photo-1600180758890-1b3c9d0b6d32?q=80&w=800&auto=format&fit=crop'}
  ];

  function formatPrice(v){ return 'R$ ' + v.toFixed(2).replace('.',','); }

  const productsGrid = document.getElementById('productsGrid');
  const cartItems = document.getElementById('cartItems');
  const cartTotalEl = document.getElementById('cartTotal');
  let cart = [];

  function renderProducts(){
    if(!productsGrid) return;
    products.forEach(p => {
      const div = document.createElement('div');
      div.className = 'product fade-in';
      div.innerHTML = `
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p class="price">${formatPrice(p.price)}</p>
        <div style="display:flex;gap:8px;align-items:center">
          <input type="number" min="0" value="0" id="qty-${p.id}" style="width:60px;padding:6px;border-radius:6px;border:1px solid rgba(255,255,255,0.04);background:transparent;color:inherit">
          <button class="btn" data-add="${p.id}">Adicionar</button>
        </div>
      `;
      productsGrid.appendChild(div);
    });
  }

  function updateCartDisplay(){
    if(!cartItems) return;
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      const row = document.createElement('div');
      row.style.display='flex';
      row.style.justifyContent='space-between';
      row.style.marginBottom='8px';
      row.innerHTML = `<div>${item.name} x ${item.qty}</div><div>${formatPrice(item.qty*item.price)}</div>`;
      cartItems.appendChild(row);
      total += item.qty*item.price;
    });
    cartTotalEl.textContent = formatPrice(total);
  }

  document.addEventListener('click', function(e){
    const btn = e.target.closest('button[data-add]');
    if(btn){
      const id = parseInt(btn.getAttribute('data-add'));
      const input = document.getElementById('qty-'+id);
      const qty = parseInt(input.value) || 0;
      if(qty <= 0){ alert('Escolha uma quantidade maior que 0'); return; }
      const product = products.find(x=>x.id===id);
      const existing = cart.find(x=>x.id===id);
      if(existing) existing.qty += qty; else cart.push({id:product.id,name:product.name,price:product.price,qty});
      updateCartDisplay();
      alert('Produto adicionado ao carrinho. Lembre-se: retirada apenas na academia.');
      input.value = 0;
    }
  });

  const checkoutBtn = document.getElementById('checkoutBtn');
  if(checkoutBtn) checkoutBtn.addEventListener('click', function(){
    if(cart.length===0){ alert('Carrinho vazio'); return; }
    // Simulate order finalization
    const orderSummary = cart.map(i=>`${i.name} x ${i.qty}`).join('\n');
    alert('Pedido recebido!\n' + orderSummary + '\n\nModo de retirada: Retirar na academia.\nVocê será contactado para combinar retirada.');
    // clear cart
    cart = [];
    updateCartDisplay();
  });

  renderProducts();
});
