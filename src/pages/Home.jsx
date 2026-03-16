
import React,{useEffect,useState} from "react";
import ProductCard from "../components/ProductCard";

function Home(){

const [products,setProducts] = useState([]);
const [search,setSearch] = useState("");
const [category,setCategory] = useState("all");

useEffect(()=>{
fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>setProducts(data))
},[]);

const filtered = products.filter(p=>{

const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
const matchCategory = category==="all" || p.category===category;

return matchSearch && matchCategory;

});

return(
<div className="container">

<h1>Products</h1>

<input
placeholder="Search product..."
onChange={(e)=>setSearch(e.target.value)}
/>

<select onChange={(e)=>setCategory(e.target.value)}>
<option value="all">All</option>
<option value="men's clothing">Men</option>
<option value="women's clothing">Women</option>
<option value="electronics">Electronics</option>
<option value="jewelery">Jewelery</option>
</select>

<div className="grid">
{filtered.map(p=>(
<ProductCard key={p.id} product={p}/>
))}
</div>

</div>
)
}

export default Home;
