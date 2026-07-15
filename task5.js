





document.getElementById("close").onclick=()=>{

document.getElementById("modal").style.display="none";

};

document.addEventListener("click",e=>{

if(e.target.classList.contains("cartBtn")){

const id=Number(e.target.dataset.id);

const product=products.find(p=>p.id===id);

const exist=cart.find(item=>item.id===id);

if(exist){

exist.qty++;

}else{

cart.push({
...product,
qty:1
});

}

renderCart();

}

});

function renderCart(){

document.getElementById("count").textContent=
cart.reduce((sum,item)=>sum+item.qty,0);

let total=0;

document.getElementById("cart").innerHTML=

cart.map(item=>{

const sub=item.price*item.qty;

total+=sub;

return`

<p>

${item.title}<br>

Qty : ${item.qty}<br>

Total : $${sub.toFixed(2)}

</p>

`;

}).join("")+

`<h2>Grand Total : $${total.toFixed(2)}</h2>`;

}