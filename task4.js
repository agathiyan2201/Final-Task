document.addEventListener("click",e=>{

if(e.target.classList.contains("image")){

const id=e.target.dataset.id;

const product=products.find(p=>p.id==id);

document.getElementById("details").innerHTML=`

<img src="${product.image}">

<h2>${product.title}</h2>

<p>${product.description}</p>

<h3>$${product.price}</h3>

<p>⭐ ${product.rating.rate}</p>

<p>${product.category}</p>

`;document.getElementById("modal").style.display="block";

}

});