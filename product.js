let params = new URLSearchParams(window.location.search);

let id = params.get("id");


fetch("https://dummyjson.com/products/" + id)

.then(function(response){
    return response.json();
})

.then(function(product){

    document.getElementById("productDetail").innerHTML = `
        <img src="${product.thumbnail}" width="300">

        <h2>${product.title}</h2>

        <p>${product.description}</p>

        <h3>Price: $${product.price}</h3>

        <h3>Category: ${product.category}</h3>

        <button>Add To Cart</button>
    `;
})

.catch(function(error){
    console.log(error);
});