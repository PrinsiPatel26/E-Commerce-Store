import React, { useEffect, createContext, useContext, useReducer } from 'react';
import { CartItem, Product } from '../types';
import { toast } from 'sonner';
interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
}
type CartAction =
{
  type: 'ADD_ITEM';
  payload: {
    product: Product;
    quantity: number;
    size?: string;
    color?: string;
  };
} |
{
  type: 'REMOVE_ITEM';
  payload: {
    id: string;
    size?: string;
    color?: string;
  };
} |
{
  type: 'UPDATE_QUANTITY';
  payload: {
    id: string;
    size?: string;
    color?: string;
    quantity: number;
  };
} |
{
  type: 'CLEAR_CART';
} |
{
  type: 'TOGGLE_DRAWER';
  payload?: boolean;
};
interface CartContextType extends CartState {
  addItem: (
  product: Product,
  quantity: number,
  size?: string,
  color?: string)
  => void;
  removeItem: (id: string, size?: string, color?: string) => void;
  updateQuantity: (
  id: string,
  quantity: number,
  size?: string,
  color?: string)
  => void;
  clearCart: () => void;
  toggleDrawer: (open?: boolean) => void;
  cartTotal: number;
  itemCount: number;
}
const initialState: CartState = {
  items: [],
  isDrawerOpen: false
};
const CartContext = createContext<CartContextType | undefined>(undefined);
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':{
        const { product, quantity, size, color } = action.payload;
        const existingItemIndex = state.items.findIndex(
          (item) =>
          item.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor === color
        );
        if (existingItemIndex >= 0) {
          const newItems = [...state.items];
          newItems[existingItemIndex].quantity += quantity;
          return {
            ...state,
            items: newItems
          };
        }
        return {
          ...state,
          items: [
          ...state.items,
          {
            ...product,
            quantity,
            selectedSize: size,
            selectedColor: color
          }]

        };
      }
    case 'REMOVE_ITEM':{
        const { id, size, color } = action.payload;
        return {
          ...state,
          items: state.items.filter(
            (item) =>
            !(
            item.id === id &&
            item.selectedSize === size &&
            item.selectedColor === color)

          )
        };
      }
    case 'UPDATE_QUANTITY':{
        const { id, size, color, quantity } = action.payload;
        if (quantity <= 0) {
          return {
            ...state,
            items: state.items.filter(
              (item) =>
              !(
              item.id === id &&
              item.selectedSize === size &&
              item.selectedColor === color)

            )
          };
        }
        return {
          ...state,
          items: state.items.map((item) =>
          item.id === id &&
          item.selectedSize === size &&
          item.selectedColor === color ?
          {
            ...item,
            quantity
          } :
          item
          )
        };
      }
    case 'CLEAR_CART':
      return {
        ...state,
        items: []
      };
    case 'TOGGLE_DRAWER':
      return {
        ...state,
        isDrawerOpen:
        action.payload !== undefined ? action.payload : !state.isDrawerOpen
      };
    default:
      return state;
  }
}
export function CartProvider({ children }: {children: ReactNode;}) {
  const [state, dispatch] = useReducer(cartReducer, initialState, (initial) => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('cart');
      if (saved) {
        try {
          return {
            ...initial,
            items: JSON.parse(saved)
          };
        } catch (e) {
          console.error('Failed to parse cart from local storage');
        }
      }
    }
    return initial;
  });
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);
  const addItem = (
  product: Product,
  quantity: number,
  size?: string,
  color?: string) =>
  {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        product,
        quantity,
        size,
        color
      }
    });
    toast.success(`Added ${product.name} to cart`);
    dispatch({
      type: 'TOGGLE_DRAWER',
      payload: true
    });
  };
  const removeItem = (id: string, size?: string, color?: string) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: {
        id,
        size,
        color
      }
    });
    toast.info('Item removed from cart');
  };
  const updateQuantity = (
  id: string,
  quantity: number,
  size?: string,
  color?: string) =>
  {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: {
        id,
        size,
        color,
        quantity
      }
    });
  };
  const clearCart = () => {
    dispatch({
      type: 'CLEAR_CART'
    });
  };
  const toggleDrawer = (open?: boolean) => {
    dispatch({
      type: 'TOGGLE_DRAWER',
      payload: open
    });
  };
  const cartTotal = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const itemCount = state.items.reduce(
    (count, item) => count + item.quantity,
    0
  );
  return (
    <CartContext.Provider
      value={{
        ...state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        toggleDrawer,
        cartTotal,
        itemCount
      }}>
      
      {children}
    </CartContext.Provider>);

}
export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}