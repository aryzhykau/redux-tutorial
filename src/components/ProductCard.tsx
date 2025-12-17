import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  currency: 'USD' | 'EUR';
  currencySymbol: string;
  convertPrice: (price: number) => number;
  viewMode: 'grid' | 'list';
}

export const ProductCard = ({ 
  product, 
  onAddToCart, 
  currencySymbol, 
  convertPrice,
  viewMode 
}: ProductCardProps) => {
  const displayPrice = convertPrice(product.price);
  
  return (
    <div className={`product-card ${viewMode}`}>
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">{currencySymbol}{displayPrice.toFixed(2)}</span>
          <button 
            className="add-to-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
