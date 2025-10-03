import React, { useState } from 'react';

const SHOP_SETTINGS = {
  brandName: 'Mi Marca',
  primaryColor: 'bg-indigo-600',
  mercadoPagoLink: 'https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=TU_PREF_ID_AQUI',
  whatsappNumber: '54911XXXXXXXX',
  santander: {
    titular: 'NOMBRE COMPLETO / RAZÓN SOCIAL',
    cbu: '0123456789012345678901',
    alias: 'mi.alias.banco',
    cuit: '20-12345678-9'
  },
  businessEmail: 'tucorreo@dominio.com',
};

const PRODUCTS = [
  { id: 'p1', name: 'Remera Classic', priceARS: 4500, sizes: ['S','M','L'], img: 'https://via.placeholder.com/420x420?text=Remera' },
  { id: 'p2', name: 'Buzo Urban', priceARS: 9800, sizes: ['M','L','XL'], img: 'https://via.placeholder.com/420x420?text=Buzo' },
];

function currency(n){ return n.toLocaleString('es-AR',{style:'currency',currency:'ARS'}); }

export default function Shop(){
  const [cart,setCart]=useState([]);
  const [selectedSize,setSelectedSize]=useState({});
  function addToCart(product){
    const size = selectedSize[product.id] || product.sizes[0];
    setCart([...cart,{...product,selectedSize:size}]);
  }
  function removeFromCart(i){ setCart(cart.filter((_,idx)=>idx!==i)); }
  function total(){ return cart.reduce((s,p)=>s+p.priceARS,0); }
  function whatsappLink(){
    const items = cart.map(p => p.name+' ('+p.selectedSize+') - '+currency(p.priceARS)).join('%0A');
    const body = encodeURIComponent('Hola! Quiero reservar:%0A'+items+'%0ATotal: '+currency(total()));
    return `https://wa.me/${SHOP_SETTINGS.whatsappNumber}?text=${body}`;
  }
  return (
    <div style={{fontFamily:'sans-serif',padding:'1rem'}}>
      <h1>{SHOP_SETTINGS.brandName}</h1>
      <h2>Productos</h2>
      <div style={{display:'flex',gap:'1rem'}}>
        {PRODUCTS.map(prod=>(
          <div key={prod.id} style={{border:'1px solid #ccc',padding:'1rem'}}>
            <img src={prod.img} alt={prod.name} style={{width:'150px'}}/>
            <h3>{prod.name}</h3>
            <p>{currency(prod.priceARS)}</p>
            <select onChange={(e)=>setSelectedSize({...selectedSize,[prod.id]:e.target.value})}>
              {prod.sizes.map(s=><option key={s}>{s}</option>)}
            </select>
            <button onClick={()=>addToCart(prod)}>Agregar</button>
          </div>
        ))}
      </div>
      <h2>Carrito</h2>
      {cart.length===0?<p>Vacío</p>:
      <ul>
        {cart.map((c,i)=>(
          <li key={i}>{c.name} {c.selectedSize} {currency(c.priceARS)} <button onClick={()=>removeFromCart(i)}>X</button></li>
        ))}
      </ul>}
      <p>Total: {currency(total())}</p>
      <a href={SHOP_SETTINGS.mercadoPagoLink} target="_blank" rel="noreferrer">Pagar con Mercado Pago</a>
      <br/>
      <a href={whatsappLink()} target="_blank" rel="noreferrer">Confirmar por WhatsApp</a>
    </div>
  );
}
