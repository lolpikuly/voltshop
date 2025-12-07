// URL для Google Sheets API
const sheetURL = "https://script.google.com/macros/s/AKfycbx0hamKfizJYbIUp4j-o5c1-3C3McrYT2HQkV0dnh0juhdzsQX78g3Et_mK2gyJwn5k/exec";  // Ваш URL API

// Функция для загрузки товаров из Google Sheets и отображения их на странице
async function fetchProducts() {
    const response = await fetch(sheetURL);
    const data = await response.json();
    displayProducts(data);
}

// Функция для отображения товаров на странице
function displayProducts(products) {
    const catalog = document.getElementById('catalog');
    products.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
            <img src="${product.photo}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>Цена: ${product.price}</p>
            <a href="https://t.me/your_bot_username?start=${product.id}" class="button">Оформить заказ</a>
        `;
        catalog.appendChild(productElement);
    });
}

// Вызов функции для загрузки товаров
fetchProducts();