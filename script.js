 // Cart functionality
        let cart = [];
        let cartCount = 0;
        const cartCountElement = document.querySelector('.cart-count');
        const cartItemsElement = document.getElementById('cart-items');
        const cartTotalElement = document.getElementById('cart-total');
        
        // Show page function
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show the selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
            });
            
            // If it's a category page, highlight the appropriate nav link
            if (['home', 'mens', 'womens', 'kids', 'sports', 'accessories'].includes(pageId)) {
                document.querySelector(`nav a[onclick="showPage('${pageId}')"]`).classList.add('active');
            }
        }
        
        // Add to cart function
        function addToCart(name, price) {
            cart.push({ name, price });
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Show confirmation
            alert(`${name} added to cart!`);
            
            // Update cart page if it's active
            if (document.getElementById('cart').classList.contains('active')) {
                updateCartDisplay();
            }
        }
        
        // Buy now function
        function buyNow(name, price) {
            addToCart(name, price);
            showPage('cart');
        }
        
        // Update cart display
        function updateCartDisplay() {
            if (cart.length === 0) {
                cartItemsElement.innerHTML = '<tr><td colspan="5" style="text-align: center;">Your cart is empty</td></tr>';
                cartTotalElement.textContent = '0.00';
                return;
            }
            
            let cartHTML = '';
            let total = 0;
            
            cart.forEach((item, index) => {
                total += item.price;
                cartHTML += `
                    <tr>
                        <td>${item.name}</td>
                        <td>$${item.price.toFixed(2)}</td>
                        <td>1</td>
                        <td>$${item.price.toFixed(2)}</td>
                        <td><button onclick="removeFromCart(${index})">Remove</button></td>
                    </tr>
                `;
            });
            
            cartItemsElement.innerHTML = cartHTML;
            cartTotalElement.textContent = total.toFixed(2);
        }
        
        // Remove from cart
        function removeFromCart(index) {
            cart.splice(index, 10);
            cartCount--;
            cartCountElement.textContent = cartCount;
        }   
    
      //  let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  alert(`${name} added to cart!`);
  localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;
  const stored = JSON.parse(localStorage.getItem("cart")) || [];
  cartItems.innerHTML = stored.map(
    item => `<p>${item.name} - $${item.price}</p>`
  ).join("");
}

function checkout() {
  alert("Proceeding to checkout!");
}
window.onload = loadCart;
