
import React from "react";
import {Link} from "react-router-dom";
import {useCart} from "../context/CartContext";

function Navbar(){
const {cart} = useCart();

const totalItems = cart.reduce((sum,i)=>sum+i.qty,0);

return(
<nav className="nav">
<h2>Online E-Cart</h2>

<div>
<Link to="/">Home</Link>
<Link to="/cart">Cart ({totalItems})</Link>
</div>

</nav>
)
}

export default Navbar;
