
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Check the latest product availability
  const getLatestProduct = (productId) => {
    try {
      const savedProducts = localStorage.getItem("ethioGlobalProducts");

      if (!savedProducts) return null;

      const products = JSON.parse(savedProducts);

      return products.find(
        (item) => String(item.id) === String(productId)
      );
    } catch (error) {
      console.error("Could not check product availability:", error);
      return null;
    }
  };

  // Add product to cart
  const addToCart = (product) => {
    const latestProduct = getLatestProduct(product.id);
    const productToAdd = latestProduct || product;

    if (productToAdd.availability === "Out of Stock") {
      return false;
    }

    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => String(item.id) === String(product.id)
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          String(item.id) === String(product.id)
            ? {
                ...item,
                ...productToAdd,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...previousItems,
        { ...productToAdd, quantity: 1 },
      ];
    });

    return true;
  };

  // Update product quantity
  const updateQuantity = (productId, change) => {
    if (change > 0) {
      const latestProduct = getLatestProduct(productId);

      if (latestProduct?.availability === "Out of Stock") {
        return false;
      }
    }

    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          String(item.id) === String(productId)
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );

    return true;
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCartItems((previousItems) =>
      previousItems.filter(
        (item) => String(item.id) !== String(productId)
      )
    );
  };

  // Clear all cart items
  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook to access cart context
export function useCart() {
  return useContext(CartContext);
}
