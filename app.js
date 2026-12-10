// Catalogo de muestra: reemplaza estos datos cuando tengas los productos reales.
const PRODUCTS = [
  {id:'gloves',name:'Guantes de entrenamiento',detail:'Palma acolchada · ajuste firme',price:18900,category:'conditioning',tag:'ACCESORIO',image:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=82'},
  {id:'rope',name:'Cuerda para saltar',detail:'Largo regulable · agarre comodo',price:14500,category:'conditioning',tag:'ACCESORIO',image:'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=82'},
  {id:'dumbbells',name:'Mancuernas',detail:'Par · recubiertas',price:34900,category:'strength',tag:'FUERZA',image:'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=82'},
  {id:'kettlebell',name:'Pesa rusa',detail:'Hierro fundido · acabado mate',price:42500,category:'strength',tag:'FUERZA',image:'https://images.unsplash.com/photo-1517838277536-f6b56d1e4c7d?auto=format&fit=crop&w=900&q=82'},
  {id:'ankle-weights',name:'Tobilleras con peso',detail:'Par · correas ajustables',price:21900,category:'strength',tag:'FUERZA',image:'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=900&q=82'},
  {id:'towel',name:'Toalla de entrenamiento',detail:'Microfibra · secado rapido',price:12900,category:'conditioning',tag:'ACCESORIO',image:'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=82'},
  {id:'shaker',name:'Botella shaker',detail:'Con mezclador · 700 ml',price:11900,category:'hydration',tag:'HIDRATACION',image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=82'},
  {id:'water-bottle',name:'Botella de agua',detail:'Reutilizable · 750 ml',price:9900,category:'hydration',tag:'HIDRATACION',image:'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=82'},
  {id:'hydration-vest',name:'Mochila de hidratacion',detail:'Para running · bolsa de agua incluida',price:48900,category:'hydration',tag:'RUNNING',image:'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=82'},
  {id:'bands',name:'Bandas elasticas',detail:'Set de 3 resistencias',price:16900,category:'conditioning',tag:'ACCESORIO',image:'https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=900&q=82'}
];
const WHATSAPP_NUMBER = '541144108002';
const cart = new Map();
const money = value => '$' + new Intl.NumberFormat('es-AR').format(value);
let activeCategory = 'all';

function renderProducts(){
  const list=PRODUCTS.filter(product=>activeCategory==='all'||product.category===activeCategory);
  document.querySelector('#products').innerHTML=list.map(product=>`<article class="product-card"><div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">${product.tag}</span><button class="quick-add" aria-label="Agregar ${product.name}" onclick="addToCart('${product.id}')">+</button></div><div class="product-info"><h3>${product.name}</h3><p>${product.detail}</p><span class="product-price">${money(product.price)}</span></div></article>`).join('');
}
document.querySelector('#filters').addEventListener('click',event=>{const button=event.target.closest('.filter');if(!button)return;activeCategory=button.dataset.category;document.querySelectorAll('.filter').forEach(item=>item.classList.toggle('active',item===button));renderProducts()});
function addToCart(id){cart.set(id,(cart.get(id)||0)+1);renderCart();const toast=document.querySelector('#toast');toast.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove('show'),1500)}
function changeQuantity(id,amount){const next=(cart.get(id)||0)+amount;if(next<=0)cart.delete(id);else cart.set(id,next);renderCart()}
function renderCart(){
  const count=[...cart.values()].reduce((sum,quantity)=>sum+quantity,0);const items=PRODUCTS.filter(product=>cart.has(product.id));
  document.querySelector('#cart-count').textContent=count;document.querySelector('#bag-count-label').textContent=`(${count})`;
  document.querySelector('#cart-empty').style.display=count?'none':'block';document.querySelector('#cart-footer').style.display=count?'block':'none';
  document.querySelector('#cart-items').innerHTML=items.map(product=>`<div class="cart-line"><img src="${product.image}" alt=""><div><h3>${product.name}</h3><small>${money(product.price)} C/U</small><div class="quantity"><button aria-label="Quitar uno" onclick="changeQuantity('${product.id}',-1)">-</button><span>${cart.get(product.id)}</span><button aria-label="Agregar uno" onclick="changeQuantity('${product.id}',1)">+</button></div></div><span class="line-price">${money(product.price*cart.get(product.id))}</span></div>`).join('');
  document.querySelector('#subtotal').textContent=money(items.reduce((sum,product)=>sum+product.price*cart.get(product.id),0));
}
function toggleCart(force){document.body.classList.toggle('cart-open',force===undefined?!document.body.classList.contains('cart-open'):force)}
function sendOrder(){
  const items=PRODUCTS.filter(product=>cart.has(product.id));if(!items.length)return;
  const list=items.map(product=>`- ${product.name} (cantidad: ${cart.get(product.id)})`).join('\n');
  const message=`Hola, Beleza Fitness! Mi consulta es por estos productos:\n\n${list}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
}

const ROUTINES=[
  {max:12,title:'MOVIMIENTO Y JUEGO',intro:'Prioriza actividades divertidas y movimiento acompañado.',days:[['LUN','20-30 min de juego activo'],['MAR','Descanso o paseo suave'],['MIE','Bici, natacion o deporte'],['JUE','Descanso'],['VIE','Juego activo en familia'],['FIN DE SEMANA','Paseo o actividad que disfrutes']],note:'Evita levantar peso sin supervision adulta.'},
  {max:17,title:'RUTINA INICIAL',intro:'Una semana sencilla para crear el habito, con ayuda de un adulto.',days:[['LUN','20-30 min de caminata o deporte'],['MAR','Movilidad suave'],['MIE','Sentadillas y flexiones contra la pared, 2 rondas'],['JUE','Descanso'],['VIE','20-30 min de actividad elegida'],['FIN DE SEMANA','Paseo suave o descanso']],note:'Detente si sientes dolor. Entrena con supervision.'},
  {max:39,title:'SEMANA INICIAL',intro:'Alterna fuerza suave y caminatas. Empieza con una ronda.',days:[['LUN','Sentadillas, flexiones de pared y bisagras de cadera'],['MAR','Caminata de 20-30 min'],['MIE','Descanso o movilidad'],['JUE','Puentes de gluteos y bird-dogs'],['VIE','Caminata o cardio suave'],['FIN DE SEMANA','Descanso']],note:'Calienta antes, aumenta poco a poco y deja dias para recuperarte.'},
  {max:59,title:'FUERZA MODERADA',intro:'Una propuesta gradual para combinar fuerza y caminatas.',days:[['LUN','Sentarse y levantarse de una silla, 2 rondas'],['MAR','Caminata comoda de 20-30 min'],['MIE','Descanso o movilidad'],['JUE','Flexiones de pared y puente de gluteos'],['VIE','Caminata suave'],['FIN DE SEMANA','Descanso']],note:'Si tienes una condicion de salud o dolor, consulta a un profesional.'},
  {max:100,title:'MOVIMIENTO SUAVE',intro:'Empieza con movimientos de bajo impacto y pausas cuando las necesites.',days:[['LUN','Caminata comoda de 10-20 min'],['MAR','Movilidad cerca de un apoyo estable'],['MIE','Descanso'],['JUE','Sentarse y levantarse de una silla'],['VIE','Caminata comoda'],['FIN DE SEMANA','Descanso']],note:'Consulta con un profesional para adaptar la actividad a tu salud y movilidad.'}
];
document.querySelector('#age-form').addEventListener('submit',event=>{
  event.preventDefault();const age=Number(document.querySelector('#age').value);const result=document.querySelector('#routine-result');
  if(!Number.isInteger(age)||age<8||age>100){result.classList.add('visible');result.innerHTML='<h3>EDAD: 8 A 100</h3><p class="routine-intro">Ingresa una edad entre 8 y 100.</p>';return}
  const routine=ROUTINES.find(item=>age<=item.max);result.innerHTML=`<h3>${routine.title}</h3><p class="routine-intro">${routine.intro}</p><ul>${routine.days.map(([day,activity])=>`<li><b>${day}</b><span>${activity}</span></li>`).join('')}</ul><p class="routine-note">${routine.note}</p>`;result.classList.add('visible');result.scrollIntoView({behavior:'smooth',block:'nearest'});
});
renderProducts();renderCart();
