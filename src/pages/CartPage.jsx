
import React from "react";
import {useCart} from "../context/CartContext";

function CartPage(){

const {cart,increaseQty,decreaseQty} = useCart();

const total = cart.reduce((sum,item)=>sum + item.price*item.qty,0);

return(

<div className="container">

<h1>Cart</h1>

{cart.map(item=>(

<div key={item.id} className="cartItem">

<img src={item.image} width="60"/>

<p>{item.title}</p>

<div>

<button onClick={()=>decreaseQty(item.id)}>-</button>

<span>{item.qty}</span>

<button onClick={()=>increaseQty(item.id)}>+</button>

</div>

<p>₹ {item.price * item.qty}</p>

</div>

))}

<h2>Total: ₹ {total.toFixed(2)}</h2>

</div>

)
}

export default CartPage;
