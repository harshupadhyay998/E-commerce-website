let productContainer =
document.getElementById("productContainer");

fetch("https://dummyjson.com/products?limit=500")

.then(function(response){
    return response.json();
})

.then(function(data){

    data.products.forEach(function(product){

        let card =
        document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

        <img src="${product.thumbnail}">

        <h3>${product.title}</h3>

        <p>Price : $${product.price}</p>

        <button>Add To Cart</button>

        `;

        card.addEventListener("click",function(){

            window.location.href =
            "product.html?id="+product.id;

        });
        card.style.border="2px solid black"
        card.style.borderRadius="10px"
        card.onclick= function(){
            window.location.href=`product.html?id=${product.id}`;
        };
        productContainer.appendChild(card);

    });

})

.catch(function(error){

    console.log(error);

});