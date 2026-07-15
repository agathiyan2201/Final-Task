


document.getElementById("search").addEventListener("input",e=>{

const value=e.target.value.toLowerCase();

displayProducts=products.filter(product=>
product.title.toLowerCase().includes(value)
);

renderProducts(displayProducts);

});

document.querySelectorAll(".category").forEach(btn=>{

btn.addEventListener("click",()=>{

const cat=btn.dataset.cat;

if(cat==="all"){

displayProducts=[...products];

}else{

displayProducts=products.filter(product=>
product.category===cat
);

}

renderProducts(displayProducts);

});

});