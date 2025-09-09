// --- Datos de productos (catálogo) ---
const products = [
    { id: 1, name: "Juego de Canillas hembra simple", category: "Canillas", description: "Set de canillas hembra universales para todo tipo de dispensers.", fullDescription: "Juego de canillas hembra simple de alta calidad, fabricadas en plástico resistente. Fáciles de instalar y de limpiar. Ideales para reemplazar canillas con fugas o rotas.", images: ["images/Juego de Canillas hembra simple_1.png", "images/Juego de Canillas hembra simple_2.png"] },
    { id: 2, name: "Juego de Canillas macho simple", category: "Canillas", description: "Set de canillas macho para un reemplazo rápido y sencillo.", fullDescription: "Juego de canillas macho simple para la mayoría de los dispensers. Material de alta durabilidad, no altera el sabor del agua. Mantiene un flujo constante y sin goteo.", images: ["images/Juego de Canillas macho simple_1.png", "images/Juego de Canillas macho simple_2.png"] },
    { id: 3, name: "Resistencia 90mm", category: "Resistencias", description: "Resistencia para dispensers de agua caliente.", fullDescription: "Resistencia de 90mm de diámetro, fabricada con materiales de alta conductividad térmica. Asegura un calentamiento rápido y eficiente del agua. Compatible con varios modelos de dispensers.", images: ["images/Resistencia 90mm_1.png", "images/Resistencia 90mm_2.png", "images/Resistencia 90mm_3.png"] },
    { id: 4, name: "Resistencia 100mm", category: "Resistencias", description: "Resistencia de 100mm para calentadores de dispensers.", fullDescription: "Resistencia de 100mm, ideal para reemplazar unidades defectuosas. Fabricada para una larga vida útil y un rendimiento óptimo. Fácil de instalar para técnicos especializados.", images: ["images/Resistencia 100mm_1.png", "images/Resistencia 100mm_2.png", "images/Resistencia 100mm_3.png"] },
    { id: 5, name: "Resistencia 115mm", category: "Resistencias", description: "Elemento calefactor de 115mm para una temperatura ideal.", fullDescription: "Resistencia de 115mm para mantener el agua caliente en tu dispenser. Diseñada para un rendimiento constante y seguro. No requiere mantenimiento frecuente.", images: ["images/Resistencia 115mm_1.png", "images/Resistencia 115mm_2.png", "images/Resistencia 115mm_3.png"] },
    { id: 6, name: "Resistencia 120mm", category: "Resistencias", description: "Resistencia de 120mm, compatible con modelos grandes.", fullDescription: "Resistencia de 120mm de diámetro, perfecta para dispensers de mayor tamaño. Garantiza un calentamiento uniforme y rápido del agua. Producto de alta durabilidad.", images: ["images/Resistencia 120mm_1.png", "images/Resistencia 120mm_2.png", "images/Resistencia 120mm_3.png"] },
    { id: 7, name: "Resistencia 130mm", category: "Resistencias", description: "Resistencia de 130mm para reemplazo en dispensers de alta capacidad.", fullDescription: "Resistencia de 130mm, ideal para dispensers de gran volumen. Fabricada para soportar altas temperaturas de manera eficiente. Proporciona una solución confiable para calentadores defectuosos.", images: ["images/Resistencia 130mm_1.png", "images/Resistencia 130mm_3.png"] },
    { id: 8, name: "Resistencia 140mm", category: "Resistencias", description: "Resistencia de 140mm para asegurar el calor en tu dispenser.", fullDescription: "Resistencia de 140mm de alto rendimiento, diseñada para una larga vida útil. Se instala fácilmente y proporciona un calentamiento rápido. Producto indispensable para el mantenimiento.", images: ["images/Resistencia 140mm_1.png", "images/Resistencia 140mm_2.png", "images/Resistencia 140mm_3.png"] },
    { id: 9, name: "Resistencia 160mm", category: "Resistencias", description: "Resistencia de 160mm, la más grande y potente.", fullDescription: "Resistencia de 160mm, la solución más potente para tus necesidades de calentamiento. Diseñada para un rendimiento superior y una durabilidad excepcional.", images: ["images/Resistencia 160mm_1.png", "images/Resistencia 160mm_2.png", "images/Resistencia 160mm_3.png"] }
];

// --- Referencias a elementos del DOM ---
const productsContainer = document.getElementById('products-container');
const productSearch = document.getElementById('product-search');
const categoryFilter = document.getElementById('category-filter');
const productModal = document.getElementById('product-modal');
const modalName = document.getElementById('modal-name');
const modalDescription = document.getElementById('modal-description');
const modalFullDescription = document.getElementById('modal-full-description');
const modalImage = document.getElementById('modal-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const quantityInput = document.getElementById('quantity-input');
const quantityErrorMsg = document.getElementById('quantity-error');
const whatsappFloatingBtn = document.getElementById('whatsapp-floating-btn');
const cartCounter = document.getElementById('cart-counter');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const clearCartBtn = document.getElementById('clear-cart-btn');
const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
const addMessage = document.getElementById('add-message');

// --- Variables de estado ---
let currentProduct = null;
let currentImageIndex = 0;
let cartItems = [];
const WHATSAPP_NUMBER = '5491166082608';

// --- Mostrar/Ocultar mensaje de error de cantidad ---
const showQuantityError = (visible = true) => {
    if (visible) {
        quantityErrorMsg.classList.remove('hidden');
    } else {
        quantityErrorMsg.classList.add('hidden');
    }
};

// --- Renderiza las tarjetas de productos en pantalla ---
const renderProducts = (productsToRender) => {
    productsContainer.innerHTML = '';
    if (productsToRender.length === 0) {
        productsContainer.innerHTML = `<p class="text-center text-gray-400 col-span-full">No se encontraron productos con esa descripción o categoría.</p>`;
        return;
    }
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('bg-gray-800', 'rounded-xl', 'shadow-lg', 'overflow-hidden', 'transform', 'hover:scale-105', 'transition-transform', 'duration-300', 'cursor-pointer', 'p-4', 'flex', 'flex-col', 'items-center', 'text-center');
        card.dataset.productId = product.id;
        const defaultImage = product.images[0] || 'https://placehold.co/800x600/F0F0F0/000000?text=Imagen+no+disponible';
        card.innerHTML = `
            <div class="w-full h-64 flex items-center justify-center bg-gray-700 rounded-lg overflow-hidden mb-4">
                <img src="${defaultImage}" alt="${product.name}" class="max-w-full max-h-full object-contain">
            </div>
            <h3 class="text-xl font-bold text-gray-100 mb-2">${product.name}</h3>
            <p class="text-gray-400 text-sm">${product.description}</p>
        `;
        productsContainer.appendChild(card);
    });
};

// --- Renderiza los productos agregados al carrito/lista ---
const renderCartItems = () => {
    cartItemsContainer.innerHTML = '';
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `<p class="text-center text-gray-400">La lista está vacía.</p>`;
        return;
    }
    cartItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('flex', 'items-center', 'justify-between', 'bg-gray-700', 'rounded-lg', 'p-3', 'mb-3', 'shadow-sm');
        cartItem.dataset.itemId = item.id;
        cartItem.innerHTML = `
            <div class="flex-1">
                <h4 class="font-bold">${item.name}</h4>
            </div>
            <div class="flex items-center gap-2">
                <button class="cart-quantity-btn bg-gray-600 text-white w-8 h-8 rounded-full hover:bg-gray-500 transition-colors duration-200" data-action="decrement" data-item-id="${item.id}">-</button>
                <span class="font-bold text-lg w-6 text-center">${item.quantity}</span>
                <button class="cart-quantity-btn bg-gray-600 text-white w-8 h-8 rounded-full hover:bg-gray-500 transition-colors duration-200" data-action="increment" data-item-id="${item.id}">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
};

// --- Inicializa la página: muestra productos y categorías ---
const init = () => {
    renderProducts(products);
    renderCartItems();
    const categories = [...new Set(products.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
};

init();

// --- Filtra productos según búsqueda y categoría ---
const filterProducts = () => {
    const searchTerm = productSearch.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    renderProducts(filteredProducts);
};

productSearch.addEventListener('keyup', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// --- Abre el modal de producto al hacer click en una tarjeta ---
productsContainer.addEventListener('click', (e) => {
    const card = e.target.closest('[data-product-id]');
    if (card) {
        const productId = parseInt(card.dataset.productId);
        currentProduct = products.find(p => p.id === productId);
        if (currentProduct) {
            currentImageIndex = 0;
            // Si los elementos del modal no existen (por accesibilidad), no hacer nada
            if (!modalName || !modalDescription || !modalFullDescription || !modalImage || !quantityInput) return;
            modalName.textContent = currentProduct.name;
            modalDescription.textContent = currentProduct.description;
            modalFullDescription.textContent = currentProduct.fullDescription;
            modalImage.src = currentProduct.images[0];
            quantityInput.value = 1;
            showQuantityError(false);
            productModal.classList.remove('hidden');
        }
    }
});

// --- Navegación de imágenes en el modal ---
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        if (currentProduct) {
            currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
            modalImage.src = currentProduct.images[currentImageIndex];
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentProduct) {
            currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length;
            modalImage.src = currentProduct.images[currentImageIndex];
        }
    });
}

// --- Cierra el modal de producto ---
const closeBtn = document.querySelector('.close-button');
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        productModal.classList.add('hidden');
    });
}

// --- Agrega producto al carrito/lista desde el modal ---
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
        if (currentProduct) {
            const quantity = parseInt(quantityInput.value, 10);
            if (isNaN(quantity) || quantity <= 0) {
                showQuantityError(true);
                return;
            }
            showQuantityError(false);

            const existingItem = cartItems.find(item => item.id === currentProduct.id);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cartItems.push({ ...currentProduct, quantity: quantity });
            }
            updateCartCounter();
            productModal.classList.add('hidden');
            if (addMessage) {
                addMessage.textContent = '¡Producto agregado a la lista!';
                addMessage.classList.remove('bg-red-600', 'bg-blue-600');
                addMessage.classList.add('bg-green-600');
                addMessage.classList.add('show');
                setTimeout(() => {
                    addMessage.classList.remove('show');
                }, 1500);
            }
            const card = document.querySelector(`[data-product-id='${currentProduct.id}']`);
            if (card) {
                card.classList.add('card-added');
                setTimeout(() => {
                    card.classList.remove('card-added');
                }, 600);
            }
        }
    });
}

// --- Actualiza el contador del carrito y muestra/oculta el botón flotante ---
const updateCartCounter = () => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCounter.textContent = totalItems;
    if (totalItems > 0) {
        whatsappFloatingBtn.classList.remove('hidden');
    } else {
        whatsappFloatingBtn.classList.add('hidden');
    }
};

// --- Abre el modal del carrito/lista al hacer click en el botón flotante ---
if (whatsappFloatingBtn) {
    whatsappFloatingBtn.addEventListener('click', () => {
        renderCartItems();
        cartModal.classList.remove('hidden');
    });
}

// --- Cierra el modal del carrito/lista ---
const cartCloseBtn = document.querySelector('.cart-close-button');
if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });
}

// --- Maneja los botones + y - de cantidad en el carrito ---
cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.cart-quantity-btn');
    if (btn) {
        const itemId = parseInt(btn.dataset.itemId);
        const item = cartItems.find(i => i.id === itemId);
        if (!item) return;

        if (btn.dataset.action === 'increment') {
            item.quantity++;
        } else if (btn.dataset.action === 'decrement') {
            item.quantity--;
            if (item.quantity <= 0) {
                cartItems = cartItems.filter(i => i.id !== itemId);
                if (addMessage) {
                    addMessage.textContent = 'Producto eliminado de la lista';
                    addMessage.classList.remove('bg-green-600', 'bg-blue-600');
                    addMessage.classList.add('bg-red-600');
                    addMessage.classList.add('show');
                    setTimeout(() => {
                        addMessage.classList.remove('show');
                        addMessage.classList.remove('bg-red-600');
                    }, 1500);
                }
            }
        }
        renderCartItems();
        updateCartCounter();
    }
});
// --- Datos de productos (catálogo) ---
const products = [
    // Cada objeto representa un producto con sus propiedades
    { id: 1, name: "Juego de Canillas hembra simple", category: "Canillas", description: "...", fullDescription: "...", images: [...] },
    // ...otros productos...
];

// --- Referencias a elementos del DOM ---
const productsContainer = document.getElementById('products-container');
const productSearch = document.getElementById('product-search');
const categoryFilter = document.getElementById('category-filter');
const productModal = document.getElementById('product-modal');
const modalName = document.getElementById('modal-name');
const modalDescription = document.getElementById('modal-description');
const modalFullDescription = document.getElementById('modal-full-description');
const modalImage = document.getElementById('modal-image');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const quantityInput = document.getElementById('quantity-input');
const quantityErrorMsg = document.getElementById('quantity-error');
const whatsappFloatingBtn = document.getElementById('whatsapp-floating-btn');
const cartCounter = document.getElementById('cart-counter');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const clearCartBtn = document.getElementById('clear-cart-btn');
const sendWhatsappBtn = document.getElementById('send-whatsapp-btn');
const addMessage = document.getElementById('add-message');

// --- Variables de estado ---
let currentProduct = null;      // Producto actualmente seleccionado en el modal
let currentImageIndex = 0;      // Índice de la imagen actual en el modal
let cartItems = [];             // Lista de productos agregados al carrito
const WHATSAPP_NUMBER = '5491166082608'; // Número de WhatsApp destino

// --- Mostrar/Ocultar mensaje de error de cantidad ---
const showQuantityError = (visible = true) => {
    if (visible) {
        quantityErrorMsg.classList.remove('hidden');
    } else {
        quantityErrorMsg.classList.add('hidden');
    }
};

// --- Renderiza las tarjetas de productos en pantalla ---
const renderProducts = (productsToRender) => {
    productsContainer.innerHTML = '';
    if (productsToRender.length === 0) {
        productsContainer.innerHTML = `<p class="text-center text-gray-400 col-span-full">No se encontraron productos con esa descripción o categoría.</p>`;
        return;
    }
    productsToRender.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('bg-gray-800', 'rounded-xl', 'shadow-lg', 'overflow-hidden', 'transform', 'hover:scale-105', 'transition-transform', 'duration-300', 'cursor-pointer', 'p-4', 'flex', 'flex-col', 'items-center', 'text-center');
        card.dataset.productId = product.id;
        const defaultImage = product.images[0] || 'https://placehold.co/800x600/F0F0F0/000000?text=Imagen+no+disponible';
        card.innerHTML = `
            <div class="w-full h-64 flex items-center justify-center bg-gray-700 rounded-lg overflow-hidden mb-4">
                <img src="${defaultImage}" alt="${product.name}" class="max-w-full max-h-full object-contain">
            </div>
            <h3 class="text-xl font-bold text-gray-100 mb-2">${product.name}</h3>
            <p class="text-gray-400 text-sm">${product.description}</p>
        `;
        productsContainer.appendChild(card);
    });
};

// --- Renderiza los productos agregados al carrito/lista ---
const renderCartItems = () => {
    cartItemsContainer.innerHTML = '';
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `<p class="text-center text-gray-400">La lista está vacía.</p>`;
        return;
    }
    cartItems.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('flex', 'items-center', 'justify-between', 'bg-gray-700', 'rounded-lg', 'p-3', 'mb-3', 'shadow-sm');
        cartItem.dataset.itemId = item.id;
        cartItem.innerHTML = `
            <div class="flex-1">
                <h4 class="font-bold">${item.name}</h4>
            </div>
            <div class="flex items-center gap-2">
                <button class="cart-quantity-btn bg-gray-600 text-white w-8 h-8 rounded-full hover:bg-gray-500 transition-colors duration-200" data-action="decrement" data-item-id="${item.id}">-</button>
                <span class="font-bold text-lg w-6 text-center">${item.quantity}</span>
                <button class="cart-quantity-btn bg-gray-600 text-white w-8 h-8 rounded-full hover:bg-gray-500 transition-colors duration-200" data-action="increment" data-item-id="${item.id}">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
};

// --- Inicializa la página: muestra productos y categorías ---
const init = () => {
    renderProducts(products);
    renderCartItems();
    // Llena el filtro de categorías
    const categories = [...new Set(products.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
};
init();

// --- Filtra productos según búsqueda y categoría ---
const filterProducts = () => {
    const searchTerm = productSearch.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    renderProducts(filteredProducts);
};

// --- Eventos de búsqueda y filtro ---
productSearch.addEventListener('keyup', filterProducts);
categoryFilter.addEventListener('change', filterProducts);

// --- Abre el modal de producto al hacer click en una tarjeta ---
productsContainer.addEventListener('click', (e) => {
    const card = e.target.closest('[data-product-id]');
    if (card) {
        const productId = parseInt(card.dataset.productId);
        currentProduct = products.find(p => p.id === productId);
        if (currentProduct) {
            currentImageIndex = 0;
            modalName.textContent = currentProduct.name;
            modalDescription.textContent = currentProduct.description;
            modalFullDescription.textContent = currentProduct.fullDescription;
            modalImage.src = currentProduct.images[0];
            quantityInput.value = 1;
            showQuantityError(false);
            productModal.classList.remove('hidden');
        }
    }
});

// --- Navegación de imágenes en el modal ---
prevBtn.addEventListener('click', () => {
    if (currentProduct) {
        currentImageIndex = (currentImageIndex - 1 + currentProduct.images.length) % currentProduct.images.length;
        modalImage.src = currentProduct.images[currentImageIndex];
    }
});
nextBtn.addEventListener('click', () => {
    if (currentProduct) {
        currentImageIndex = (currentImageIndex + 1) % currentProduct.images.length;
        modalImage.src = currentProduct.images[currentImageIndex];
    }
});

// --- Cierra el modal de producto ---
document.querySelector('.close-button').addEventListener('click', () => {
    productModal.classList.add('hidden');
});

// --- Agrega producto al carrito/lista desde el modal ---
addToCartBtn.addEventListener('click', () => {
    if (currentProduct) {
        const quantity = parseInt(quantityInput.value, 10);
        if (isNaN(quantity) || quantity <= 0) {
            showQuantityError(true);
            return;
        }
        showQuantityError(false);

        // Si ya existe en el carrito, suma la cantidad
        const existingItem = cartItems.find(item => item.id === currentProduct.id);
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cartItems.push({ ...currentProduct, quantity: quantity });
        }
        updateCartCounter();
        productModal.classList.add('hidden');
        // Muestra mensaje flotante de agregado
        if (addMessage) {
            addMessage.textContent = '¡Producto agregado a la lista!';
            addMessage.classList.add('show');
            setTimeout(() => {
                addMessage.classList.remove('show');
            }, 1500);
        }
        // Efecto visual en la tarjeta
        const card = document.querySelector(`[data-product-id='${currentProduct.id}']`);
        if (card) {
            card.classList.add('card-added');
            setTimeout(() => {
                card.classList.remove('card-added');
            }, 600);
        }
    }
});

// --- Actualiza el contador del carrito y muestra/oculta el botón flotante ---
const updateCartCounter = () => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCounter.textContent = totalItems;
    if (totalItems > 0) {
        whatsappFloatingBtn.classList.remove('hidden');
    } else {
        whatsappFloatingBtn.classList.add('hidden');
    }
};

// --- Abre el modal del carrito/lista al hacer click en el botón flotante ---
whatsappFloatingBtn.addEventListener('click', () => {
    renderCartItems();
    cartModal.classList.remove('hidden');
});

// --- Cierra el modal del carrito/lista ---
document.querySelector('.cart-close-button').addEventListener('click', () => {
    cartModal.classList.add('hidden');
});

// --- Maneja los botones + y - de cantidad en el carrito ---
cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.cart-quantity-btn');
    if (btn) {
        const itemId = parseInt(btn.dataset.itemId);
        const item = cartItems.find(i => i.id === itemId);
        if (!item) return;

        if (btn.dataset.action === 'increment') {
            item.quantity++;
        } else if (btn.dataset.action === 'decrement') {
            item.quantity--;
            // Si la cantidad llega a 0, elimina el producto del carrito
            if (item.quantity <= 0) {
                cartItems = cartItems.filter(i => i.id !== itemId);
                // Muestra mensaje flotante de eliminado
                if (addMessage) {
                    addMessage.textContent = 'Producto eliminado de la lista';
                    addMessage.classList.add('show');
                    setTimeout(() => {
                        addMessage.classList.remove('show');
                        addMessage.textContent = '¡Producto agregado a la lista!';
                    }, 1500);
                }
            }
        }
        renderCartItems();
        updateCartCounter();
    }
});

// --- Vacía todo el carrito/lista ---
clearCartBtn.addEventListener('click', () => {
    cartItems = [];
    renderCartItems();
    updateCartCounter();
    cartModal.classList.add('hidden');
});

// --- Envía la lista por WhatsApp y limpia el carrito ---
sendWhatsappBtn.addEventListener('click', () => {
    const message = "Hola, me gustaría solicitar los siguientes repuestos:\n\n" +
        cartItems.map(item => `- ${item.name} (${item.quantity})`).join('\n') +
        "\n\nMe gustaría coordinar una compra.";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    cartItems = [];
    updateCartCounter();
    cartModal.classList.add('hidden');
});
// --- Vacía todo el carrito/lista ---
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        cartItems = [];
        renderCartItems();
        updateCartCounter();
        cartModal.classList.add('hidden');
        // Mensaje flotante de lista vaciada
        if (addMessage) {
            addMessage.textContent = '¡La lista fue vaciada!';
            addMessage.classList.remove('bg-green-600', 'bg-red-600');
            addMessage.classList.add('bg-blue-600');
            addMessage.classList.add('show');
            setTimeout(() => {
                addMessage.classList.remove('show');
                addMessage.classList.remove('bg-blue-600');
            }, 1500);
        }
    });
}

// --- Envía la lista por WhatsApp y limpia el carrito ---
if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
        const message = "Hola, me gustaría solicitar los siguientes repuestos:\n\n" +
            cartItems.map(item => `- ${item.name} (${item.quantity})`).join('\n') +
            "\n\nMe gustaría coordinar una compra.";
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
        cartItems = [];
        updateCartCounter();
        cartModal.classList.add('hidden');
    });
}