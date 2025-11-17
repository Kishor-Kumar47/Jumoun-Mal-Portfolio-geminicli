document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productName = urlParams.get('product');

    const product = products.find(p => p.name === productName);

    const productDetailsContainer = document.getElementById('product-details-content');

    if (product) {
        productDetailsContainer.innerHTML = `
            <div class="col-md-6 offset-md-3">
                <div class="card">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <div class="card-body">
                        <h2 class="card-title">${product.name}</h2>
                        <p class="card-text">${product.description}</p>
                        <a href="products.html" class="btn btn-primary">Back to Products</a>
                        <a href="mailto:jumounmal@yahoo.com?subject=Order for ${product.name}" class="btn btn-success">Order Now</a>
                        <a href="https://wa.me/923008374973?text=I%27m%20interested%20in%20${product.name}" class="btn btn-info">WhatsApp Order</a>
                    </div>
                </div>
            </div>
        `;
    } else {
        productDetailsContainer.innerHTML = `
            <div class="col-12 text-center">
                <p>Product details not found.</p>
                <a href="products.html" class="btn btn-primary">Back to Products</a>
            </div>
        `;
    }
});
