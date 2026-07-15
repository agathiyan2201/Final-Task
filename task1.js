const API="https://fakestoreapi.com/products";

let products=[];
let displayProducts=[];
let cart=[];

const productDiv=document.getElementById("products");

fetch(API)
.then(res=>res.json())
.then(data=>{
products=data;
displayProducts=[...products];
renderProducts(displayProducts);
});

function renderProducts(arr){

if(arr.length===0){
productDiv.innerHTML="<h2>No Products Found</h2>";
return;
}
productDiv.innerHTML=arr.map(product=>`

<div class="card">

<img src="${product.image}" class="image" data-id="${product.id}">

<h4>${product.title}</h4>

<h3>$${product.price}</h3>

<button class="cartBtn" data-id="${product.id}">
Add To Cart
</button>

</div>

`).join("");

}
