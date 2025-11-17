const products = [
    {
        name: 'Banana',
        image: 'images/product_3.jpg',
        description: 'Fresh and delicious bananas from our farm.'
    },
    {
        name: 'Mango',
        image: 'images/product_4.jpeg',
        description: 'Sweet and juicy mangoes, grown with care.'
    },
    {
        name: 'Suger Cane',
        image: 'images/product_1.jpeg',
        description: 'Natural and healthy suger cane for a refreshing taste.'
    },
    {
        name: 'Wheat',
        image: 'images/product_5.webp',
        description: 'High-quality wheat for all your baking needs.'
    },
    {
        name: 'Cotton',
        image: 'images/product_6.jpeg',
        description: 'Premium cotton for the textile industry.'
    },
    {
        name: 'Payaya',
        image: 'images/product_2.jpg',
        description: 'Premium sweet, tropical fruit with a soft.'
    }
];

const productsContainer = document.getElementById('products-container');

products.forEach(product => {
    const productCard = `
        <div class="col-md-4">
            <div class="card product-card">
                <a href="${product.image}" data-lg-size="1600-1067">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                </a>
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <a href="mailto:jumounmal@yahoo.com?subject=Order for ${product.name}" class="btn btn-primary">Order Now</a>
                    <a href="https://wa.me/923008374973?text=I%27m%20interested%20in%20${product.name}" class="btn btn-info">WhatsApp Order</a>
                    
                </div>
            </div>
        </div>
    `;
    productsContainer.innerHTML += productCard;
});

lightGallery(document.getElementById('products-container'), {
    selector: 'a'
});
