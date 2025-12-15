import { useState } from 'react'
import './App.css'
import type { Product, CartItem } from './types'
import { Header } from './components/Header'
import { ProductCard } from './components/ProductCard'
import { Cart } from './components/Cart'

function App() {
  // Sample product data - this would typically come from an API
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: 'Classic White T-Shirt',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      description: 'Comfortable cotton t-shirt for everyday wear',
      category: 'T-Shirts'
    },
    {
      id: 2,
      name: 'Denim Jeans',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1542272454315-7f6fabf981a3?w=400&h=400&fit=crop',
      description: 'Classic blue denim with a modern fit',
      category: 'Jeans'
    },
    {
      id: 3,
      name: 'Leather Jacket',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
      description: 'Premium leather jacket for style and warmth',
      category: 'Jackets'
    },
    {
      id: 4,
      name: 'Summer Dress',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
      description: 'Light and breezy dress perfect for summer',
      category: 'Dresses'
    },
    {
      id: 5,
      name: 'Wool Sweater',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop',
      description: 'Cozy wool sweater for cold weather',
      category: 'Sweaters'
    },
    {
      id: 6,
      name: 'Cotton Hoodie',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
      description: 'Casual hoodie with front pocket',
      category: 'Hoodies'
    },
    {
      id: 7,
      name: 'Cargo Pants',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop',
      description: 'Functional cargo pants with multiple pockets',
      category: 'Pants'
    },
    {
      id: 8,
      name: 'Sports Jacket',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=400&fit=crop',
      description: 'Athletic jacket for active lifestyle',
      category: 'Jackets'
    }
  ]);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Add product to cart
  const handleAddToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.product.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { product, quantity: 1 }]);
    }
  };

  // Update quantity of item in cart
  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return;
    
    setCartItems(cartItems.map(item =>
      item.product.id === productId
        ? { ...item, quantity }
        : item
    ));
  };

  // Remove item from cart
  const handleRemoveItem = (productId: number) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
  };

  // Toggle cart sidebar
  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  // Calculate total items in cart
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app">
      <Header 
        cartItemCount={cartItemCount}
        onCartClick={handleCartToggle}
      />
      
      <main className="main-content">
        <h2 className="section-title">Our Collection</h2>
        <div className="product-grid">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </main>

      <Cart
        cartItems={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  )
}

export default App
