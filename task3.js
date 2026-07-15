

document.getElementById("lowHigh").addEventListener("click",()=>{

displayProducts=[...displayProducts].sort((a,b)=>a.price-b.price);

renderProducts(displayProducts);

});

document.getElementById("highLow").addEventListener("click",()=>{

displayProducts=[...displayProducts].sort((a,b)=>b.price-a.price);

renderProducts(displayProducts);

});