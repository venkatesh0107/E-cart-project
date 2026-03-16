
import React from "react";
import {useCart} from "../context/CartContext";

function ProductCard({product}){

const {addToCart} = useCart();

return(
<div className="product">

<img src={product.image} alt={product.title}/>

<h4>{product.title}</h4>

<p>₹ {product.price}</p>

<button onClick={()=>addToCart(product)}>
Add To Cart
</button>

</div>
)
}

export default ProductCard;
