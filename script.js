document.getElementById("menuBtn").onclick = function () {
    document.getElementById("menu").classList.toggle("show");
};

document.getElementById("text").oninput = function () {
    document.getElementById("count").innerText = this.value.length;
};

let products = [
    { name: "Pen", category: "stationary" },
    { name: "Scale", category: "stationary" },
    { name: "Sofa", category: "furniture" },
    { name: "Wardrobe", category: "furniture" }
];

function showProducts(category) {
    let output = "";

    products.forEach(function(product) {
        if (category === "all" || product.category === category) {
            output += "<div>" + product.name + "</div>";
        }
    });

    document.getElementById("products").innerHTML = output;
}

document.getElementById("filter").onchange = function () {
    showProducts(this.value);
};

showProducts("all");